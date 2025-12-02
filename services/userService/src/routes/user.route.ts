import Router from "express";
import { verifyJwt, verifyRefreshToken } from "../middleware/auth.middleware";
import {
  createuser,
  fetchMultipleUsers,
  fetchUser,
  refreshToken,
  updateUserData,
  userLogout,
} from "../controller/user.controller";
import { verifyInternalAuth } from "../middleware/internalAuth.middleware";

const appRouter = Router();

///// Routes for the user services -------------------------------------/
appRouter.get("/users", verifyJwt, fetchUser);

appRouter.post("/users", createuser);

appRouter.patch("/users", verifyJwt, updateUserData);

appRouter.get("/users/multiple", verifyInternalAuth, fetchMultipleUsers);

appRouter.post("/users/logout", verifyJwt, userLogout);

appRouter.get("/users/refreshJwtToken", verifyRefreshToken, refreshToken);
export default appRouter;
