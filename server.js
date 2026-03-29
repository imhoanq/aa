import "dotenv/config";
import express from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine.js";
import initWebRoute from "./src/route/web.js";
import connectDB from "./config/ConnectDB.js";
let app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

viewEngine(app);
initWebRoute(app);
connectDB();

let port = process.env.PORT || 6611;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
