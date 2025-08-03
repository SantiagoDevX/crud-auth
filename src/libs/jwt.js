import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

export const generateAccessToken = (payload) => {
  return new Promise((resolve, reject) => {
    jwt.sign(payload, config.app.jwtSecret, { expiresIn: "1h" }, (err, token) =>
      err ? reject(err) : resolve(token)
    );
  });
};
