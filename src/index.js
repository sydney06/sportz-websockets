import express from "express";

const app = express();
const port = 8000;

// Use built-in JSON middleware to automatically parse JSON request bodies
app.use(express.json());

// Simple GET route that returns a short message
app.get("/", (req, res) => {
  res.json({ message: "Hello! Your Express server is up and running." });
});

// Start the server and log the URL
app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
