import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";
import jwt, { type SignOptions } from "jsonwebtoken";
import env from "../config/env";

export const login = async (req: Request, res: Response) => {
	const { email, password } = req.body;
	const user = await prisma.user.findUnique({
		where: { email },
	});

	if (!user) {
		return res.status(401).json({ message: "Invalid email or password" });
	}

	const isPasswordCorrect = await bcrypt.compare(password, user.password);

	if (!isPasswordCorrect) {
		return res.status(401).json({ message: "Invalid email or password" });
	}

	const token = jwt.sign({ id: user.id }, env.JWT_SECRET, {
		expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
	});

	res.json({ message: "Login successful!", token: token });
};

export const register = async (req: Request, res: Response) => {
	const { email, password, name } = req.body;
	const user = await prisma.user.findUnique({ where: { email } });

	if (user) {
		return res.status(400).json({ message: "Email already exists" });
	}
	const hashedPassword = await bcrypt.hash(password, 10);
	const newUser = await prisma.user.create({
		data: { email, password: hashedPassword, name },
	});
	const token = jwt.sign({ id: newUser.id }, env.JWT_SECRET, {
		expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
	});
	res.json({ message: "Register successful", token: token });
};
