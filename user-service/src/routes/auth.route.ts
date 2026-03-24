import { Router } from "express";
import { login, register } from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router: Router = Router();

router.post("/login", authMiddleware, login);
router.post("/register", register);

export default router;
