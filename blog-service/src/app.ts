import express from "express";
import cors from "cors";
import postRoute from "./routes/post.route";
import { requireGateway } from "./middlewares/getway.middleware";

const app: express.Express = express();

app.set("trust proxy", true);
app.use(requireGateway);
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

app.use("/", postRoute);

app.all("/*splat", async (req, res) => {
	res.status(404).send("Not found");
});

export default app;
