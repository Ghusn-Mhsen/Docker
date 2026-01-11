const express = require("express");
const mongoose = require("mongoose");
const redis = require("redis");
const { createConnection } = require("typeorm");
const app = express();

// Init App
const PORT = process.env.PORT || 4000;
app.use(express.json());

// Connect DB
const DB_USER = "root";
const DB_PASSWORD = "example";
const DB_PORT = 27017;
const DB_HOST = "mongo";
const URL = `mongodb://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/?authSource=admin`;

mongoose
  .connect(URL)
  .then(() => console.log("Connected to DB."))
  .catch((err) => console.log(`Error in connection DB: ${err}`));

// Connect to PostgreSQL using TypeORM
const POSTGRES_USER = "root";
const POSTGRES_PASSWORD = "example";
const POSTGRES_HOST = "postgres"; // The name of the Postgres container
const POSTGRES_PORT = 5432; // Default PostgreSQL port
const POSTGRES_NAME = "mydatabase"; // You can set the database name here
const POSTGRES_URL = `postgres://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_NAME}`;

// Create TypeORM connection
createConnection({
  type: "postgres",
  host: POSTGRES_HOST,
  port: POSTGRES_PORT,
  username: POSTGRES_USER,
  password: POSTGRES_PASSWORD,
  database: POSTGRES_NAME,
  entities: [
    // Add your entities here, e.g. User, Product
  ],
  synchronize: true, // This will automatically create the database schema
  logging: false,
})
  .then(() => console.log("Connected to PostgreSQL."))
  .catch((err) => console.log(`Error in connection to PostgreSQL: ${err}`));

// Connect To Redis
const REDIS_HOST = "redis";
const REDIS_PORT = 6379;

const redisClient = redis.createClient({
  url: `redis://${REDIS_HOST}:${REDIS_PORT}`,
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));
redisClient.on("connect", () => console.log("Connected To Redis."));
redisClient.connect();

app.get("/", (req, res) => {
  redisClient.set("products", "products...");
  res.send("<h1>Welcome to the Express Server</h1>");
});

app.get("/:products", async (req, res) => {
  const { products } = req.params;
  console.log(products);
  const data = await redisClient.get(products);
  res.send(`<h>Welcome to the Express Server ${data} </h>`);
});

app.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}`);
});
