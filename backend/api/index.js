const { NestFactory } = require("@nestjs/core");
const { ExpressAdapter } = require("@nestjs/platform-express");
const path = require("node:path");
const express = require(require.resolve("express", { paths: [path.dirname(require.resolve("@nestjs/platform-express"))] }));
const { AppModule } = require("../dist/app.module");

const server = express();
let appPromise = null;

async function getApp() {
  if (!appPromise) {
    appPromise = (async () => {
      const app = await NestFactory.create(AppModule, new ExpressAdapter(server), { logger: false });
      app.enableCors();
      await app.init();
      return app;
    })();
  }
  return appPromise;
}

module.exports = async function handler(req, res) {
  await getApp();
  return server(req, res);
};
