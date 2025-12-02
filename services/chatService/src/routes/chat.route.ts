import Express from "express";
import { createChat, getConversations } from "../controller/chat.controller";
import { verifyJwt } from "../middleware/auth.middleware";

const appRouter = Express.Router();

appRouter.post("/chat/:chatListId",verifyJwt, createChat);

/// Route for getting all the conversations --------/

appRouter.get("/chat/:chatId",verifyJwt, getConversations);
export default appRouter;