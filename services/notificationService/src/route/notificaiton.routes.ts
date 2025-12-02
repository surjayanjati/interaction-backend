import Router from "express";
import {
  getNotifications,
  sendEmailInviteToUser,
  sendNotifications,
} from "../controller/notification.controller";
import { verifyJwt } from "../middleware/auth.middleware";

const appRouter = Router();

appRouter.post("/notification", verifyJwt, sendNotifications);

appRouter.get("/notification", verifyJwt, getNotifications);

appRouter.post("/notification/invite", verifyJwt, sendEmailInviteToUser);
export default appRouter;
