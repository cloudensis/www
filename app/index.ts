import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { trimTrailingSlash } from "hono/trailing-slash";
import type { AppEnv } from "./factory.ts";
import { errorHandler } from "./handlers/errors.tsx";
import { homeHandler } from "./handlers/home.tsx";

const app = new Hono<AppEnv>();

app.use(
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'none'"],
      styleSrc: ["'self'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
    },
  }),
);
app.use(csrf());
app.use(async (c, next) => {
  const ip = c.req.header("CF-Connecting-IP");
  if (ip) {
    const { success } = await c.env.RATE_LIMITER.limit({ key: ip });
    if (!success) {
      throw new HTTPException(429);
    }
  }
  await next();
});
app.use(trimTrailingSlash({ alwaysRedirect: true }));

app.get("/", homeHandler);

app.notFound(() => {
  throw new HTTPException(404);
});
app.onError(errorHandler);

export default app;
