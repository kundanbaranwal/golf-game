const db = require("../config/db");

exports.uploadProof = async (req, res) => {
  try {
    const { draw_id, proof_url } = req.body; // Ignore match_type from user; system generated it

    if (!draw_id || !proof_url) {
      return res
        .status(400)
        .json({ message: "draw_id and proof_url are required" });
    }
    const [existing] = await db.query(
      "SELECT id FROM winners WHERE draw_id = ? AND user_id = ?",
      [draw_id, req.user.id]
    );

    if (existing.length === 0) {
      return res.status(403).json({ message: "Verification process applies to confirmed winners only." });
    }

    await db.query(
      "UPDATE winners SET proof_url = ?, status = 'pending' WHERE id = ?",
      [proof_url, existing[0].id]
    );

    return res.status(200).json({ message: "Proof submitted successfully", winnerId: existing[0].id });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to submit proof", error: error.message });
  }
};

exports.getMyWinners = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT w.id, w.draw_id, w.match_type, w.proof_url, w.status, w.prize_amount,
              d.draw_date, d.num1, d.num2, d.num3, d.num4, d.num5
       FROM winners w
       LEFT JOIN draws d ON d.id = w.draw_id
       WHERE w.user_id = ?
       ORDER BY w.id DESC`,
      [req.user.id],
    );

    return res.json(rows);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch winner records",
      error: error.message,
    });
  }
};

exports.getPendingWinners = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT w.id, w.user_id, u.name AS user_name, u.email, w.draw_id, w.proof_url,
              w.match_type, w.status, w.prize_amount
       FROM winners w
       LEFT JOIN users u ON u.id = w.user_id
       WHERE w.status = 'pending'
       ORDER BY w.id DESC`,
    );

    return res.json(rows);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch pending winners",
      error: error.message,
    });
  }
};

exports.updateWinnerStatus = async (req, res) => {
  try {
    const winnerId = Number(req.params.id);
    const { status, prize_amount = null } = req.body;

    if (!Number.isInteger(winnerId)) {
      return res.status(400).json({ message: "Invalid winner id" });
    }

    if (!["pending", "paid", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status: must be pending, paid, or rejected" });
    }

    const [result] = await db.query(
      "UPDATE winners SET status = ?, prize_amount = ? WHERE id = ?",
      [status, prize_amount, winnerId],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Winner record not found" });
    }
    // Send Winner Status Update Email
    const [winnerUser] = await db.query("SELECT u.email, u.name FROM users u JOIN winners w ON u.id = w.user_id WHERE w.id = ?", [winnerId]);
    if (winnerUser.length > 0) {
      const { sendEmail } = require("../utils/emailService");
      
      let emailContent = "";
      if (status === "paid") {
        emailContent = `<p>Great news! Your prize of £${prize_amount.toFixed(2)} has been fully verified and paid out. Thanks for supporting your charity!</p>`;
      } else if (status === "rejected") {
        emailContent = `<p>We're sorry to inform you that your winner proof was rejected. Please contact support for more details.</p>`;
      } else {
        emailContent = `<p>Your winner status was updated to: ${status}.</p>`;
      }

      await sendEmail({
        to: winnerUser[0].email,
        subject: `Update on your Winner Status - Golf with Charity`,
        html: `<h2>Hello ${winnerUser[0].name},</h2>
               ${emailContent}
               <p>The Golf with Charity Team</p>`
      });
    }
    return res.json({ message: "Winner status updated" });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update winner status",
      error: error.message,
    });
  }
};

exports.getAllWinners = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT w.id, w.user_id, u.name AS user_name, u.email, w.draw_id, w.proof_url, w.match_type, w.status, w.prize_amount FROM winners w LEFT JOIN users u ON u.id = w.user_id ORDER BY w.id DESC`
    );
    return res.json(rows);
  } catch(error) {
    return res.status(500).json({ error: error.message });
  }
};