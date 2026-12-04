import { createRequire } from "module";

const require = createRequire(import.meta.url);
const jsonServer = require("json-server");
const data = require("../db.json");

const server = jsonServer.create();
// Clone data agar aman di memori serverless
const router = jsonServer.router(JSON.parse(JSON.stringify(data)));

server.use(jsonServer.bodyParser);
server.use((req, res, next) => {
  // Hapus awalan /api agar cocok dengan endpoint di db.json
  if (req.url.startsWith("/api")) {
    req.url = req.url.replace(/^\/api/, "") || "/";
  }
  next();
});
server.use(router);

export default server;
