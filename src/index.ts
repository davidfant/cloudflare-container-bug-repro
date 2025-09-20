import { serve } from "@hono/node-server";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { logger as honoLogger } from "hono/logger";
import { requestId } from "hono/request-id";
import z from "zod";

const app = new Hono()
  .use(requestId())
  .use(honoLogger())
  .post("/echo", async (c) => {
    const text = await c.req.raw.clone().text();
    console.log("BODY", text);
    return c.json({ ok: false, body: text });
  })
  .post(
    "/validate",
    zValidator("json", z.object({ message: z.string() })),
    async (c) => {
      const { message } = c.req.valid("json");
      console.log("MESSAGE", message);
      return c.json({ ok: true, message });
    }
  );

export type AppType = typeof app;

serve(
  { fetch: app.fetch, port: Number(process.env.PORT!), hostname: "0.0.0.0" },
  (info) => console.log("Server started on port", info.port)
);
