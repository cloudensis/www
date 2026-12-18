import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { AppEnv } from "../factory.ts";
import { ErrorPage } from "../views/pages/error.tsx";

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  if (err instanceof HTTPException && err.status === 404) {
    const message = "お探しのページは移動または削除された可能性があります。URLをご確認ください。";
    return c.html(<ErrorPage title="ページが見つかりません" message={message} />, 404);
  }
  if (err instanceof HTTPException) {
    return c.html(<ErrorPage title={String(err.status)} message={err.message} />, err.status);
  }
  console.error(err);
  const message =
    "申し訳ありません。処理中に問題が発生しました。時間をおいて、再度お試しください。";
  return c.html(<ErrorPage title="エラーが発生しました" message={message} />, 500);
};
