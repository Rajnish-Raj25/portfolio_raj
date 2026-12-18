import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const isProduction = config.get<string>("NODE_ENV") === "production";
  const configuredOrigin = config.get<string>("CORS_ORIGIN");
  if (isProduction && !configuredOrigin) {
    throw new Error("CORS_ORIGIN must be configured in production.");
  }

  const allowedOrigin = configuredOrigin ?? "http://localhost:3000";
  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(allowedOrigin);
  } catch {
    throw new Error("CORS_ORIGIN must be a valid origin URL.");
  }
  if (
    parsedOrigin.origin !== allowedOrigin ||
    (isProduction && parsedOrigin.protocol !== "https:")
  ) {
    throw new Error(
      "CORS_ORIGIN must be a bare origin and use HTTPS in production.",
    );
  }

  const jwtSecret = config.get<string>("JWT_SECRET");
  if (isProduction && (!jwtSecret || jwtSecret.length < 32)) {
    throw new Error("JWT_SECRET must be configured with at least 32 characters.");
  }

  const port = Number(config.get<string>("PORT") ?? "4000");
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  app.setGlobalPrefix("api/v1");
  const express = app.getHttpAdapter().getInstance();
  express.disable("x-powered-by");
  if (isProduction) {
    express.set("trust proxy", 1);
  }
  app.use(
    (
      _request: unknown,
      response: { setHeader(name: string, value: string): unknown },
      next: () => void,
    ) => {
      response.setHeader("X-Content-Type-Options", "nosniff");
      response.setHeader("X-Frame-Options", "DENY");
      response.setHeader("Referrer-Policy", "no-referrer");
      response.setHeader("Cache-Control", "no-store");
      response.setHeader(
        "Content-Security-Policy",
        "default-src 'none'; frame-ancestors 'none'",
      );
      next();
    },
  );
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: false },
    }),
  );
  app.enableCors({
    origin: allowedOrigin,
    credentials: true,
  });

  app.enableShutdownHooks();
  await app.listen(port);
}

void bootstrap();
