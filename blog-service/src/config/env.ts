import "dotenv/config";

const env = {
	PORT: process.env.PORT || 3001,
	DATABASE_URL: process.env.DATABASE_URL!,
	JWT_SECRET: process.env.JWT_SECRET!,
	JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN!,
	GATEWAY_SECRET: process.env.GATEWAY_SECRET || "super-secret-gateway-key",
};

export default env;
