import Express from "express";
import { createChatList, getChatLists } from "../controller/chatList.controller";
import { verifyJwt } from "../middleware/auth.middleware";

const appRouter = Express.Router();

appRouter.post("/chatlist/:chatListId",verifyJwt, createChatList);

/// Route for getting the chat lists ------------------------------/

appRouter.get("/chatlist",verifyJwt, getChatLists);
export default appRouter;