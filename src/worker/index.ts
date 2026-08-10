import { Hono } from "hono";
import { renderPrivacyPage } from "./pages/privacy";
const app = new Hono<{ Bindings: Env }>();

app.get("/api/", (c) => c.json({ name: "Steeped" }));

app.get("/privacy", (c) => c.html(renderPrivacyPage()));

export default app;
