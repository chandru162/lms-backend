import express from "express";
import { ApiError, Response } from "./src/utils/handler.js";
import cors from "cors";
import morgan from "morgan";
import env from "./src/utils/config.js";
import errorHandler from "./src/utils/error.js";
import httpStatus from "http-status";
import DbConnection from "./src/database/db.conection.js";

import router from "./src/router/index.js";

const app = express();
DbConnection();

app.use(
  cors({
    origin: "*",
    methods: "*",
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.get("/", (req, res) => {
  const data = "server home page!";
  const home = Response(
    true,
    data,
    `Welcome Server is running on port ${env.PORT}`,
  );
  res.status(httpStatus.OK).send(home);
});

app.use("/v1", router);

app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`server running on port ${env.PORT}`);
  console.log(`http://localhost:${env.PORT}`);
});
