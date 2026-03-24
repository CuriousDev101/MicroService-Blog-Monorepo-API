import { Router } from "express";
import {
	getPostsController,
	createPostController,
} from "../controllers/post.controllers";
import {
	getPostController,
	updatePostController,
	deletePostController,
} from "../controllers/post.controllers";
import { authMiddleware } from "../middlewares/auth.middleware";

const router: Router = Router();

router.get("/", getPostsController);
router.get("/:id", getPostController);

router.post("/", authMiddleware, createPostController);
router.put("/:id", authMiddleware, updatePostController);
router.delete("/:id", authMiddleware, deletePostController);

export default router;
