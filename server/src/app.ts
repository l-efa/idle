import express from "express";
import cors from "cors";
import "dotenv/config";
import { appURL, port } from "./config/config.js";
import router from "./router.js";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: appURL,
    credentials: true,
  })
);
console.log("Starting server...");

//--------------------------------------------------------------------------

app.use(router);

//--------------------------------------------------------------------------

// mongodb connection & port listen
try {
  /*
  if (!mongoURI) {
    throw new Error("Missing MONGO_URI in environment variables");
  }

  await mongoose.connect(mongoURI);
  console.log("connected to mongodb!");
  */

  app.listen(port, () => {
    console.log("listening port: ", port);
  });
} catch (error) {
  if (error instanceof Error) {
    console.error("Error:", error.message);
  } else {
    console.error("Unknown error:", error);
  }
  process.exit(1);
}
