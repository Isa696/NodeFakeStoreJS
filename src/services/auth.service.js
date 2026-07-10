import jwt from "jsonwebtoken";

export const AuthService = {
  validateCredentials(username, password) {
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    return username === adminUsername && password === adminPassword;
  },

  generateToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "24h",
    });
  },
};
