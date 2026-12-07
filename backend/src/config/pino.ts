import pino from "pino";
import { env, isProduction } from "./env.js";

// LOG_LEVEL / LOG_TO_STDERR let hosts that discard stdout (cPanel/Passenger
// sends stdout to /dev/null and keeps stderr.log) still capture warnings.
const destination = process.env.LOG_TO_STDERR === "true" ? pino.destination(2) : undefined;

export const logger = pino({
  level: process.env.LOG_LEVEL || (isProduction ? "info" : "debug"),
  transport: isProduction
    ? undefined
    : {
        target: "pino-pretty",
        options: { colorize: true, translateTime: "HH:MM:ss.l" },
      },
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "body.password",
      "body.message",
      "body.content",
      "messages[*].content",
    ],
    censor: "[REDACTED]",
  },
}, destination);
