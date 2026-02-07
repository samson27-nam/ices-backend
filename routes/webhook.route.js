import { Router } from "express";
import handleWebhook from "../controllers/webhook.controller.js";

const webhookRouter = Router();
webhookRouter.post('/', handleWebhook);

export default webhookRouter;