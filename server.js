const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.url);
    if (req.url === "/") {
        res.end("hello world");
    }
    else if (req.url === "/contact") {
        res.end("Contact page")
    }
    else if (req.url === "/about") {
        res.end("About page")
    }
    else{
        res.end("Page not found");
    }
});

const DEFAULT_PORT = Number(process.env.PORT) || 3000;
let currentPort = DEFAULT_PORT;

function startServer(port) {
    server.listen(port, () => {
        console.log(`Server is listening on port ${port}`);
    });
}

server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
        console.warn(`Port ${currentPort} is already in use. Trying port ${currentPort + 1}...`);
        currentPort += 1;
        setTimeout(() => startServer(currentPort), 100);
        return;
    }

    console.error("Server error:", err);
    process.exit(1);
});

startServer(currentPort);