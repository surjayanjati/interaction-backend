import Express = require("express");
import { verifyJwt } from "../middleware/auth.middleware";
import {
  createInvitation,
  getInvitations,
  updateInvitationStatus,
} from "../controller/invite.controller";

const appRouter = Express.Router();

appRouter.post("/invites", verifyJwt, createInvitation);

appRouter.get("/invites", verifyJwt, getInvitations);

appRouter.put("/invites/update-status/:invitationId", verifyJwt, updateInvitationStatus);
export default appRouter;
