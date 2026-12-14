const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const appDirectory = __dirname;
const port = 41737;
const mimeTypes = {
	".css": "text/css; charset=utf-8",
	".html": "text/html; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".json": "application/json; charset=utf-8",
	".png": "image/png",
	".svg": "image/svg+xml",
	".webmanifest": "application/manifest+json"
};

const server = http.createServer((request, response) => {
	if (request.method !== "GET" && request.method !== "HEAD") {
		response.writeHead(405, { Allow: "GET, HEAD" });
		response.end();
		return;
	}

	let pathname;
	try {
		pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname);
	} catch {
		response.writeHead(400);
		response.end("Invalid URL");
		return;
	}

	if (pathname === "/__health") {
		response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
		response.end(JSON.stringify({ app: "david-bright-path" }));
		return;
	}

	const filePath = path.resolve(appDirectory, `.${pathname}`);
	const relativePath = path.relative(appDirectory, filePath);
	if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
		response.writeHead(403);
		response.end("Forbidden");
		return;
	}

	fs.stat(filePath, (statError, stats) => {
		const resolvedFile = !statError && stats.isDirectory()
			? path.join(filePath, "index.html")
			: filePath;

		fs.readFile(resolvedFile, (readError, content) => {
			if (readError) {
				response.writeHead(readError.code === "ENOENT" ? 404 : 500);
				response.end(readError.code === "ENOENT" ? "Not found" : "Could not read app file");
				return;
			}

			response.writeHead(200, {
				"Content-Type": mimeTypes[path.extname(resolvedFile).toLowerCase()] || "application/octet-stream",
				"X-Content-Type-Options": "nosniff",
				"Cache-Control": "no-cache"
			});
			response.end(request.method === "HEAD" ? undefined : content);
		});
	});
});

server.on("error", (error) => {
	console.error("David Bright Path local server failed:", error);
	process.exitCode = 1;
});

server.listen(port, "127.0.0.1");
