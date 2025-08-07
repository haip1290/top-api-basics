import express from "express";
import "dotenv/config";
// routes
import routes from "./routes/index.js";
// DB
import models from "./models/index.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  req.context = { models, me: models.users[1] };
  next();
});

app.use((req, res, next) => {
  req.me = req.context.me[1];
  next();
});

app.use("/sessions", routes.session);
app.use("/users", routes.user);
app.use("/messages", routes.message);

app.get("/", (req, res) => {
  res.json("Receive a GET HTTP method");
});

app.post("/", (req, res) => {
  res.json("Receive a POST HTTP method");
});

app.put("/", (req, res) => {
  res.json("Receive a PUT HTTP method");
});

app.delete("/", (req, res) => {
  res.json("Receive a DELETE HTTP method");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is runnign on port ${PORT}`);
});
