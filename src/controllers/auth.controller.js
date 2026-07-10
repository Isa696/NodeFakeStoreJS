import { AuthService } from "../services/auth.service.js";

export const AuthController = {
  login(req, res, next) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          error: "Los campos username y password son obligatorios",
        });
      }

      const isValid = AuthService.validateCredentials(username, password);

      if (!isValid) {
        return res.status(401).json({
          error: "Credenciales inválidas",
        });
      }

      const token = AuthService.generateToken({ username });

      res.status(200).json({
        message: "Autenticación exitosa",
        token,
        authorization: `Bearer ${token}`,
      });
    } catch (error) {
      next(error);
    }
  },
};
