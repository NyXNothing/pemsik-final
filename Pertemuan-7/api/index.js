import { createRequire } from "module";
import path from "path";
import fs from "fs";

const require = createRequire(import.meta.url);
const jsonServer = require("json-server");

const server = jsonServer.create();
const dbPath = path.join(process.cwd(), "db.json");
const data = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const router = jsonServer.router(data);
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(
  jsonServer.rewriter({
    "/api/*": "/$1",
  })
);
server.use(router);

export default server;
