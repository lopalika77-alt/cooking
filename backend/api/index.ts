import { NestFactory } from "@nestjs/core";
import { ExpressAdapter } from "@nestjs/platform-express";
import express from "express";
import { AppModule } from "../src/app.module";

const server = express();
export default async function handler(req: any, res: any) {
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server), { logger: false });
  app.enableCors();
  await app.init();
  return server(req, res);
}
