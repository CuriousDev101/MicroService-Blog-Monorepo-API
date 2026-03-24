import { Request, Response, NextFunction } from "express";
import env from "../config/env";

export const requireGateway = (
	req: Request,
	_res: Response,
	next: NextFunction,
) => {
	const gatewaySecret = req.headers["x-gateway-secret"];
	const expectedSecret = env.GATEWAY_SECRET;

	if (!gatewaySecret || gatewaySecret !== expectedSecret) {
		throw new Error("Unauthorized access");
	}

	next();
};
