const db = require("../config/db");

exports.calculatePrize = async (totalPool) => {
  return {
    fiveMatch: totalPool * 0.4,
    fourMatch: totalPool * 0.35,
    threeMatch: totalPool * 0.25,
  };
};

exports.countMatches = (drawNumbers = [], userNumbers = []) => {
  const drawSet = new Set(drawNumbers.map(Number));
  let matches = 0;

  for (const n of userNumbers.map(Number)) {
    if (drawSet.has(n)) matches += 1;
  }

  return matches;
};

exports.computeDrawWinnings = async (db, generatedNumbers) => {
  const drawSet = new Set(generatedNumbers.map(Number));

  // 1. Get active subscriptions count
  const [subs] = await db.query("SELECT user_id FROM subscriptions WHERE status = 'active'");
  const activeCount = subs.length;
  const activeUserSet = new Set(subs.map(s => s.user_id));

  // 2. Fixed portion calculation per subscriber - Configurable logic
  const PORTION_PER_USER = Number(process.env.PRIZE_POOL_CONTRIBUTION || 20); 
  const currentPool = activeCount * PORTION_PER_USER;

  // 3. Roll-over from last published draw
  const [lastDraw] = await db.query("SELECT rollover_amount FROM draws WHERE status = 'published' ORDER BY id DESC LIMIT 1");
  const previousRollover = lastDraw.length > 0 ? Number(lastDraw[0].rollover_amount || 0) : 0;

  // 4. Gather 5 scores for each active user
  const [allScores] = await db.query("SELECT user_id, score FROM scores ORDER BY date DESC, id DESC");
  const userScoresMap = {};
  for (const row of allScores) {
    if (!activeUserSet.has(row.user_id)) continue; 
    if (!userScoresMap[row.user_id]) userScoresMap[row.user_id] = [];
    if (userScoresMap[row.user_id].length < 5) userScoresMap[row.user_id].push(row.score);
  }

  // 5. Evaluate Matches
  const winners5 = [];
  const winners4 = [];
  const winners3 = [];

  for (const [userId, scores] of Object.entries(userScoresMap)) {
    let matches = 0;
    for (const score of scores) {
      if (drawSet.has(Number(score))) matches += 1;
    }
    
    if (matches === 5) winners5.push(Number(userId));
    else if (matches === 4) winners4.push(Number(userId));
    else if (matches === 3) winners3.push(Number(userId));
  }

  // 6. Calculate Payouts 
  // - Match 5 = 40% + Rollover
  const match5Total = (currentPool * 0.40) + previousRollover;
  let match5Prize = 0;
  let nextRollover = 0;

  if (winners5.length > 0) {
    match5Prize = match5Total / winners5.length;
  } else {
    // Carries forward if unclaimed
    nextRollover = match5Total; 
  }

  // - Match 4 = 35%
  const match4Total = currentPool * 0.35;
  const match4Prize = winners4.length > 0 ? (match4Total / winners4.length) : 0;

  // - Match 3 = 25%
  const match3Total = currentPool * 0.25;
  const match3Prize = winners3.length > 0 ? (match3Total / winners3.length) : 0;

  return {
    totalPool: currentPool + previousRollover,
    currentPool,
    previousRollover,
    nextRollover,
    
    match5Total, match5Prize, winners5,
    match4Total, match4Prize, winners4,
    match3Total, match3Prize, winners3,
  };
};
