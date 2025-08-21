const express = require("express");
const path = require("path");

const app = express();
const port = 5500;

// Serve all static files from the project root
app.use(express.static(__dirname));

// Render your index.html from dist
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
});
