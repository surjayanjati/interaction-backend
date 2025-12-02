import Express = require("express");
import dotenv = require("dotenv");
import { startMongoDb } from "./src/config/db.config";
import appRouter from "./src/routes/invite.routes";

dotenv.config();
let PORT_NO = process.env.PORT;
const app = Express();

app.use(Express.json());
app.use("/api/v1", appRouter);
startMongoDb();

app.listen(PORT_NO, () => {
  console.log(`server is running on port ${PORT_NO}`);
});
