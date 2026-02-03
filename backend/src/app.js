import express from "express";
import cors from "cors";
import morgan from "morgan";

import routes from "./routes.js";
import { notFound } from "../middlewares/notFound.middleware.js";
import { errorHandler } from "../middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
