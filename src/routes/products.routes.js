import { Router } from "express";
import { ProductsController } from "../controllers/products.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", authMiddleware, ProductsController.getAll);
router.get("/:id", authMiddleware, ProductsController.getById);
router.post("/create", authMiddleware, ProductsController.create);
router.delete("/:id", authMiddleware, ProductsController.delete);

export default router;
