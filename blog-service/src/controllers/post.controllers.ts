import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getPostsController = async (_req: Request, res: Response) => {
	const posts = await prisma.post.findMany();
	res.status(200).json(posts);
};

export const createPostController = async (req: Request, res: Response) => {
	console.log("userId", req.userId);
	const { title, content } = req.body;

	if (!title || !content) {
		return res.status(400).json({ error: "Missing title or content" });
	}

	const post = await prisma.post.create({
		data: {
			title,
			content,
			userId: req.userId,
		},
	});
	res.status(201).json(post);
};

export const getPostController = async (req: Request, res: Response) => {
	const id = req.params.id as string;
	const post = await prisma.post.findUnique({
		where: {
			id,
		},
	});

	if (!post) {
		return res.status(404).json({ error: "Post not found" });
	}

	res.status(200).json(post);
};

export const updatePostController = async (req: Request, res: Response) => {
	const id = req.params.id as string;
	const { title, content } = req.body;

	if (!title && !content) {
		return res
			.status(400)
			.json({ error: "Missing title or content", title, content });
	}

	const post = await prisma.post.update({
		where: {
			id,
		},
		data: {
			title,
			content,
		},
	});

	res.status(200).json(post);
};

export const deletePostController = async (req: Request, res: Response) => {
	const id = req.params.id as string;

	const post = await prisma.post.delete({
		where: {
			id,
		},
	});

	res.status(200).json(post);
};
