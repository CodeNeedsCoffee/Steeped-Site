import { Hono } from "hono";
import { renderDeleteAccountPage } from "./pages/delete-account";
import { renderPrivacyPage } from "./pages/privacy";
const app = new Hono<{ Bindings: Env }>();

app.get("/api/", (c) => c.json({ name: "Steeped" }));

app.get("/privacy", (c) => c.html(renderPrivacyPage()));

app.get("/delete-account", (c) => c.html(renderDeleteAccountPage()));

export default app;
