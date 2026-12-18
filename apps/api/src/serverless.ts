import type { IncomingMessage, ServerResponse } from "node:http";
import type { INestApplication } from "@nestjs/common";
import { createApp } from "./bootstrap";

let appPromise: Promise<INestApplication> | undefined;

function getApp(): Promise<INestApplication> {
  appPromise ??= createApp().then(async (app) => {
    await app.init();
    return app;
  });

  return appPromise;
}

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  const requestUrl = new URL(
    request.url ?? "/",
    `https://${request.headers.host ?? "localhost"}`,
  );
  const apiPath = requestUrl.searchParams.get("__portfolio_path");
  if (!apiPath || !apiPath.startsWith("/api/v1/")) {
    response.statusCode = 404;
    response.end();
    return;
  }

  const query = new URLSearchParams(requestUrl.searchParams);
  query.delete("__portfolio_path");
  request.url = `${apiPath}${query.size ? `?${query}` : ""}`;

  const app = await getApp();
  const express = app.getHttpAdapter().getInstance();

  await new Promise<void>((resolve) => {
    const complete = () => resolve();
    response.once("finish", complete);
    response.once("close", complete);
    express(request, response);
  });
}
