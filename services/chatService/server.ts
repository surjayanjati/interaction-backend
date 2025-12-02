import Express = require("express");
import dotenv = require("dotenv");
import { startMongoDb } from "./src/db.config";
import appRouter from "./src/routes/chat.route";

dotenv.config();

const app = Express();

app.use(Express.json());

app.use("/api/v1", appRouter);
//// Connection to Mongodb --------------------------------------------/
startMongoDb();

app.listen(process.env.PORT, () => {
    console.log(`Chat Service is running on port ${process.env.PORT}`);
});