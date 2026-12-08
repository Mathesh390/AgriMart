import winston from "winston";

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
    })
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: "logs/activity.log",
      level: "info",
    }),
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
    }),
  ],
});

export const writeAuditLog = (action, details = {}) => {
  logger.info(`${action} | ${JSON.stringify(details)}`);
};

export const writeErrorLog = (action, details = {}) => {
  logger.error(`${action} | ${JSON.stringify(details)}`);
};

export default logger;