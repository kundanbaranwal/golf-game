const db = require("../config/db");
const { generateDraw } = require("../services/drawService");
const { computeDrawWinnings } = require("../services/prizeService");

exports.runDraw = async (req, res) => {
  try {
    const { mode = "algorithmic", simulate = false } = req.body || {};

    // Potential to inject DB weighting here
    const sourceNumbers = [];
    const numbers = generateDraw(sourceNumbers);
    const status = simulate ? "simulated" : "pending";

    // Project the winnings using active sub count
    const projectedWinnings = await computeDrawWinnings(db, numbers);

    const sql = `
      INSERT INTO draws(draw_date,num1,num2,num3,num4,num5,status,total_pool,rollover_amount,match5_pool,match4_pool,match3_pool)
      VALUES(CURDATE(),?,?,?,?,?,?,?,?,?,?,?)
    `;

    const [result] = await db.query(sql, [
      ...numbers,
      status,
      projectedWinnings.totalPool,
      projectedWinnings.nextRollover,
      projectedWinnings.match5Total,
      projectedWinnings.match4Total,
      projectedWinnings.match3Total,
    ]);

    return res.status(201).json({
      message: simulate ? "Draw simulation generated" : "Draw generated",
      drawId: result.insertId,
      numbers,
      status,
      projected_winners: {
        match_5: {
          pool: projectedWinnings.match5Total,
          winners: projectedWinnings.winners5.length,
          prize_each: projectedWinnings.match5Prize,
          rollover_if_none: projectedWinnings.nextRollover,
        },
        match_4: {
          pool: projectedWinnings.match4Total,
          winners: projectedWinnings.winners4.length,
          prize_each: projectedWinnings.match4Prize,
        },
        match_3: {
          pool: projectedWinnings.match3Total,
          winners: projectedWinnings.winners3.length,
          prize_each: projectedWinnings.match3Prize,
        },
      },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to run draw", error: error.message });
  }
};

exports.publishDraw = async (req, res) => {
  try {
    const drawId = Number(req.params.id);
    if (!Number.isInteger(drawId))
      return res.status(400).json({ message: "Invalid id" });

    // Ensure it exists and is pending
    const [pendingDraws] = await db.query(
      "SELECT * FROM draws WHERE id = ? AND status = 'pending'",
      [drawId],
    );
    if (pendingDraws.length === 0) {
      return res
        .status(404)
        .json({ message: "Pending Draw not found to publish." });
    }

    const draw = pendingDraws[0];
    const generatedNumbers = [
      draw.num1,
      draw.num2,
      draw.num3,
      draw.num4,
      draw.num5,
    ];

    // Compute identical results locking in the live subscribers logic
    const winningData = await computeDrawWinnings(db, generatedNumbers);

    const [result] = await db.query(
      `UPDATE draws 
       SET status = 'published', total_pool = ?, rollover_amount = ?, match5_pool = ?, match4_pool = ?, match3_pool = ?
       WHERE id = ?`,
      [
        winningData.totalPool,
        winningData.nextRollover,
        winningData.match5Total,
        winningData.match4Total,
        winningData.match3Total,
        drawId,
      ],
    );

    // Auto-create winner records so admin can verify/pay them later!
    const insertWinner = async (userId, matchType, prize) => {
      // Avoid inserting duplicates
      const [existing] = await db.query(
        "SELECT id FROM winners WHERE user_id = ? AND draw_id = ?",
        [userId, drawId],
      );
      if (existing.length === 0) {
        await db.query(
          "INSERT INTO winners(user_id, draw_id, match_type, prize_amount, status) VALUES (?,?,?,?,'pending')",
          [userId, drawId, matchType, prize],
        );
        // Send Winner Alert Email
        const [users] = await db.query("SELECT email, name FROM users WHERE id = ?", [userId]);
        if (users.length > 0) {
          const { sendEmail } = require("../utils/emailService");
          await sendEmail({
            to: users[0].email,
            subject: "🎉 You're a Winner! - Golf with Charity",
            html: `<h2>Congratulations ${users[0].name}, you won!</h2>
                   <p>You matched ${matchType} numbers in the latest draw and won £${prize.toFixed(2)}! 🏆</p>
                   <p>Log in to your dashboard to submit your scorecard proof and claim your prize.</p>`
          });
        }
      }
    };

    for (let uid of winningData.winners5)
      await insertWinner(uid, 5, winningData.match5Prize);
    for (let uid of winningData.winners4)
      await insertWinner(uid, 4, winningData.match4Prize);
    for (let uid of winningData.winners3)
      await insertWinner(uid, 3, winningData.match3Prize);

    // Send Draw Results System Update to ALL active subscribers
    const [subscribers] = await db.query(
      "SELECT u.email, u.name FROM users u JOIN subscriptions s ON u.id = s.user_id WHERE s.status = 'active'"
    );
    const { sendEmail } = require("../utils/emailService");
    for (let sub of subscribers) {
      await sendEmail({
        to: sub.email,
        subject: "📢 Latest Draw Results are Out! - Golf with Charity",
        html: `<h2>Hello ${sub.name},</h2>
               <p>The newest draw numbers have been officially published: <b>${generatedNumbers.join(", ")}</b>.</p>
               <p>Log in to your dashboard to view your results!</p>`
      });
    }

    return res.json({
      message: "Draw formally published and winners calculated.",
      winnings: winningData,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error", error: error.message });
  }
};

exports.getLatestDraw = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, draw_date, num1, num2, num3, num4, num5, status
       FROM draws
       ORDER BY draw_date DESC, id DESC
       LIMIT 1`,
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "No draw found" });
    }

    return res.json(rows[0]);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch draw", error: error.message });
  }
};

exports.getDrawHistory = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, draw_date, num1, num2, num3, num4, num5, status
       FROM draws
       ORDER BY draw_date DESC, id DESC
       LIMIT 50`,
    );

    return res.json(rows);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch draw history", error: error.message });
  }
};
