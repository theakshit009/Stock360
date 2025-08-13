import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

let sql;

export const connectDB = async () => {
  try {
    sql = neon(process.env.DATABASE_URL);
    const result = await sql`SELECT version()`;
    console.log("Connected to Neon PostgreSQL");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};
