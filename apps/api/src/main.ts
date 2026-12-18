import { ConfigService } from "@nestjs/config";
import { createApp } from "./bootstrap";

async function bootstrap() {
  const app = await createApp();
  const config = app.get(ConfigService);
  const port = Number(config.get<string>("PORT") ?? "4000");
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  await app.listen(port);
}

void bootstrap();
