require("dotenv").config();

const http = require("http");
const app = require("./src/app");
const connectDB = require("./src/configs/db.config");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

connectDB();

server.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});