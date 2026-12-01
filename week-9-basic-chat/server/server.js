import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/message", (req, res) => {
    const { text } = req.body;

    console.log("Message received:", text);

    return res.json({
        message: `Client typed "${text}". This is the server's default response.`
    });
});

app.listen(3001, () => {
    console.log("Server running at http://localhost:3001");
});