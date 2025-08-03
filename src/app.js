import express from "express";
import { config } from "./config/env.js";

const app = express();
app.set("port", config.app.port);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

export default app;
