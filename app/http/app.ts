import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { trimTrailingSlash } from "hono/trailing-slash";
import type { AppEnv } from "./factory.ts";
import { errorHandler } from "./handlers/error-handler.tsx";
import { homeHandler } from "./handlers/page/home.tsx";
import { rateLimitMiddleware } from "./middleware/rate-limit.ts";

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
app.use(rateLimitMiddleware);
app.use(trimTrailingSlash({ alwaysRedirect: true }));

app.get("/", homeHandler);

app.notFound(() => {
  throw new HTTPException(404);
});
app.onError(errorHandler);

export default app;
