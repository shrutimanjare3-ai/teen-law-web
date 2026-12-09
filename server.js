const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT || 3000);
const FRONTEND_DIR = path.resolve(__dirname, "..", "frontend");
const ANSWERS_PATH = path.resolve(__dirname, "..", "database", "legal-answers.json");
const USERS_PATH = path.resolve(__dirname, "..", "database", "users.json");

const answers = JSON.parse(fs.readFileSync(ANSWERS_PATH, "utf8"));
const users = JSON.parse(fs.readFileSync(USERS_PATH, "utf8"));
const sessions = new Map();

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

function sendJson(res, status, value) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(value));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 100000) reject(new Error("Request too large"));
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

function passwordHash(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function parseCookies(req) {
  const cookies = {};
  for (const item of (req.headers.cookie || "").split(";")) {
    const [name, ...rest] = item.trim().split("=");
    if (name) cookies[name] = decodeURIComponent(rest.join("="));
  }
  return cookies;
}

function getSession(req) {
  const token = parseCookies(req).session;
  return token ? sessions.get(token) : null;
}

async function handleLogin(req, res) {
  try {
    const payload = await readJson(req);
    const username = String(payload.username || "").trim();
    const password = String(payload.password || "");
    const user = users.find(item => item.username === username);

    if (!user || passwordHash(password) !== user.passwordHash) {
      return sendJson(res, 401, { error: "Invalid username or password." });
    }

    const token = crypto.randomBytes(32).toString("hex");
    sessions.set(token, { username: user.username, createdAt: Date.now() });
    res.writeHead(200, {
      "Set-Cookie": `session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=28800`,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    });
    res.end(JSON.stringify({ authenticated: true, username: user.username }));
  } catch (error) {
    sendJson(res, 400, { error: error.message });
  }
}

function handleLogout(req, res) {
  const token = parseCookies(req).session;
  if (token) sessions.delete(token);
  res.writeHead(200, {
    "Set-Cookie": "session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0",
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify({ authenticated: false }));
}

async function handleApi(req, res) {
  try {
    const payload = await readJson(req);
    const key = `${payload.topic}|${payload.subtopic}`;
    const record = answers[key];
    if (!record) {
      return sendJson(res, 404, {
        error: "No answer found",
        explanation: "A verified answer for this exact situation is not available yet.",
        steps: [
          "Write down what happened, with dates, names and proof.",
          "Get free legal help through Tele-Law or the District Legal Services Authority.",
          "Check the official text on India Code."
        ],
        law: "Varies by issue"
      });
    }
    sendJson(res, 200, record);
  } catch (error) {
    sendJson(res, 400, { error: error.message });
  }
}

function serveStatic(req, res) {
  const pathname = req.url === "/" ? "/index.html" : new URL(req.url, "http://localhost").pathname;
  const filePath = path.resolve(FRONTEND_DIR, `.${pathname}`);

  if (!filePath.startsWith(FRONTEND_DIR + path.sep)) {
    return sendJson(res, 403, { error: "Forbidden" });
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream" });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/api/login") {
    handleLogin(req, res);
    return;
  }
  if (req.method === "POST" && req.url === "/api/logout") {
    handleLogout(req, res);
    return;
  }
  if (req.method === "GET" && req.url === "/api/session") {
    const session = getSession(req);
    sendJson(res, session ? 200 : 401, {
      authenticated: Boolean(session),
      username: session ? session.username : null
    });
    return;
  }
  if (req.method === "POST" && req.url === "/api/legal-answer") {
    if (!getSession(req)) {
      sendJson(res, 401, { error: "Login required." });
      return;
    }
    handleApi(req, res);
    return;
  }
  if (req.method === "GET") {
    serveStatic(req, res);
    return;
  }
  sendJson(res, 405, { error: "Method not allowed" });
});

server.listen(PORT, HOST, () => {
  console.log(`Teen Law Web running at http://${HOST}:${PORT}`);
});
