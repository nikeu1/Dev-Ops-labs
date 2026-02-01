const http = require("http");
const os   = require("os");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    status:   "ok",
    user:     os.userInfo().username,
    uid:      process.getuid(),
    hostname: os.hostname()
  }, null, 2));
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
  console.log("Running as:", os.userInfo().username, "UID:", process.getuid());
});