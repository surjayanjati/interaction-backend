import Express = require("express");

import dotenv = require("dotenv");
import "./src/config/firebase.config";
import { startMongoDb } from "./src/config/db.config";
import cookieParser from "cookie-parser";
import appRouter from "./src/route/notificaiton.routes";

const app = Express();
dotenv.config();

app.use(Express.json());
app.use(cookieParser());

app.use("/api/v1", appRouter);
const PORT = process.env.PORT;

//// Connection to Mongodb --------------------------------------------/
startMongoDb();

//// Server is starting on port ---------------------------------------/

app.listen(PORT, () => {
  console.log(`server has started on port no ${PORT}`);
});
