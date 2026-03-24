import express from "express";
import cors from "cors";
import { createProxyMiddleware, fixRequestBody } from "http-proxy-middleware";
import { ClientRequest, IncomingMessage, ServerResponse } from "node:http";
import "dotenv/config";

const app: express.Express = express();

const GATEWAY_SECRET = process.env.GATEWAY_SECRET || "super-secret-gateway-key";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use((req, _res, next) => {
	console.log(req.method, req.url);
	next();
});

// Proxy configuration
const routes = {
	"/users": process.env.USER_SERVICE_URL || "http://localhost:3001",
	"/posts": process.env.POST_SERVICE_URL || "http://localhost:3002",
};

// Security middleware to add secret header to all proxy requests
const addGatewaySecret = (
	proxyReq: ClientRequest,
	_req: IncomingMessage,
	_res: ServerResponse<IncomingMessage>,
) => {
	proxyReq.setHeader("x-gateway-secret", GATEWAY_SECRET);
};

// Setup proxies
Object.entries(routes).forEach(([path, target]) => {
	app.use(
		`/api/v1${path}`,
		createProxyMiddleware({
			target,
			changeOrigin: true,
			pathRewrite: {
				[`^/api/v1${path}`]: "",
			},
			on: {
				proxyReq: (proxyReq, req, res) => {
					addGatewaySecret(proxyReq, req, res);
					fixRequestBody(proxyReq, req);
				},
			},
		}),
	);
});

app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

export default app;
