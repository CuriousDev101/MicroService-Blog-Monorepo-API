import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getUserById = async (req: Request, res: Response) => {
	const id = req.params.id as string;
	const user = await prisma.user.findUnique({ where: { id } });
	res.json(user);
};

export const updateUserById = async (req: Request, res: Response) => {
	const id = req.params.id as string;
	const { email, password, name } = req.body;
	const user = await prisma.user.update({
		where: { id },
		data: { email, password, name },
	});
	res.json(user);
};
