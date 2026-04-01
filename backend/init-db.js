require("dotenv").config();
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: undefined, // Don't specify database for init
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const connection = pool.promise();

async function initDatabase() {
  try {
    console.log("🔄 Initializing database...");

    // Create database if not exists
    const dbName = process.env.DB_NAME || "golf_platform";
    console.log(`📁 Creating database '${dbName}' if not exists...`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    console.log(`✓ Database '${dbName}' ready`);

    // Connect to the specific database
    await connection.query(`USE ${dbName}`);

    // Read schema.sql
    const schemaPath = path.join(__dirname, "sql", "schema.sql");
    const schema = fs.readFileSync(schemaPath, "utf8");

    // Split by semicolon and filter empty statements
    const statements = schema
      .split(";")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.startsWith("--"));

    // Execute each statement
    for (const statement of statements) {
      try {
        await connection.query(statement);
        console.log("✓", statement.substring(0, 60) + "...");
      } catch (error) {
        console.error("✗", statement.substring(0, 60) + "...", error.message);
      }
    }

    console.log("✅ Database initialization complete!");
  } catch (error) {
    console.error("❌ Database initialization failed:", error);
  } finally {
    await connection.end();
    process.exit(0);
  }
}

initDatabase();
