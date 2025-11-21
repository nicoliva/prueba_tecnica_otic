const { Pool } = require("pg");

const pool = new Pool({
  user: "demo",
  host: "db",
  database: "demo",
  password: "demo",
  port: 5432,
  max: 100,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

module.exports = pool;
