import { Router } from "express";
import { v4 } from "uuid";

const router = Router();

router.get("/", (req, res) => {
  res.json(req.context.models.messages);
});

router.get("/:messageId", (req, res) => {
  res.json(req.context.models.messages[req.params.messageId]);
});

router.post("/", (req, res) => {
  const id = v4();
  let message = { id, text: req.body.text, userId: req.context.me.id };
  req.context.models.messages[id] = message;
  return res.json(message);
});

router.delete("/:messageId", (req, res) => {
  const { [req.params.messageId]: message, ...otherMessages } =
    req.context.models.messages;
  req.context.models.messages = otherMessages;
  return res.json(message);
});

export default router;
