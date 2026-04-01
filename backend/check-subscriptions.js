require("dotenv").config();
const mysql = require("mysql2");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "golf_platform",
});

const connection = pool.promise();

async function checkSubscriptions() {
  try {
    console.log("📊 Checking all subscriptions...\n");

    const [subscriptions] = await connection.query(`
      SELECT 
        s.id,
        s.user_id,
        u.name,
        u.email,
        s.plan,
        s.status,
        s.renewal_date,
        s.created_at
      FROM subscriptions s
      JOIN users u ON s.user_id = u.id
      ORDER BY s.created_at DESC
    `);

    if (subscriptions.length === 0) {
      console.log("❌ No subscriptions found");
    } else {
      console.log(`✅ Found ${subscriptions.length} subscription(s):\n`);
      subscriptions.forEach((sub) => {
        console.log(`📌 Subscription ID: ${sub.id}`);
        console.log(`   User: ${sub.name} (${sub.email})`);
        console.log(`   Plan: ${sub.plan}`);
        console.log(`   Status: ${sub.status}`);
        console.log(`   Renewal Date: ${sub.renewal_date}`);
        console.log(`   Created: ${sub.created_at}\n`);
      });
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await connection.end();
    process.exit(0);
  }
}

checkSubscriptions();
