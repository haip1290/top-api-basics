import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  return res.json(req.context.models.users);
});

router.get("/:userId", (req, res) => {
  return res.json(req.context.models.users[req.params.userId]);
});

router.post("/users", (req, res) => {
  return res.json("POST HTTP method on user resource");
});

router.put("/users/:userId", (req, res) => {
  return res.json("PUT HTTP method on user resource");
});

router.delete("/users/:userId", (req, res) => {
  return res.json(`DELETE HTTP method on user/${req.params.userId} resource`);
});

export default router;
