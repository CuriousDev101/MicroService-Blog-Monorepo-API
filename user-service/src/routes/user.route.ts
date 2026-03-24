import { Router } from "express";
import { getUserById, updateUserById } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router: Router = Router();

router.use(authMiddleware);
router.get("/:id", getUserById);
router.put("/:id", updateUserById);

export default router;
