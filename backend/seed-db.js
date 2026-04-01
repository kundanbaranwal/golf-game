require("dotenv").config();
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "golf_platform",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const connection = pool.promise();

async function seedDatabase() {
  try {
    console.log("🌱 Seeding database...");

    // Read seed.sql
    const seedPath = path.join(__dirname, "sql", "seed.sql");
    const seed = fs.readFileSync(seedPath, "utf8");

    // Split by semicolon and filter empty statements
    const statements = seed
      .split(";")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.startsWith("--"));

    // Execute each statement
    for (const statement of statements) {
      try {
        await connection.query(statement);
        console.log("✓", statement.substring(0, 60) + "...");
      } catch (error) {
        if (!error.message.includes("Duplicate entry")) {
          console.error("✗", statement.substring(0, 60) + "...", error.message);
        } else {
          console.log("⚠", statement.substring(0, 60) + "... (already exists)");
        }
      }
    }

    console.log("✅ Database seeding complete!");
  } catch (error) {
    console.error("❌ Database seeding failed:", error);
  } finally {
    await connection.end();
    process.exit(0);
  }
}

seedDatabase();
