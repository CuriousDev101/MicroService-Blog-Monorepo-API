import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import env from "../config/env";

declare global {
	namespace Express {
		interface Request {
			userId: string;
		}
	}
}

export const authMiddleware = (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const authHeader = req.headers["authorization"];
	const token = authHeader && authHeader.split(" ")[1];
	if (!token) {
		return res.status(401).json({ error: "Access denied! Token missing." });
	}
	try {
		const decoded = jwt.verify(token, env.JWT_SECRET!) as {
			id: string;
		};
		req.userId = decoded.id;
		next();
	} catch (error) {
		res.status(401).json({ message: "Invalid token" });
	}
};
