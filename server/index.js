const express = require("express");

const app = express();

app.get("/", (req, res) => {
    console.log("Serving request...");
    res.send("Hello from server");
})

app.listen(7777, () => {
    console.log("Listening on port 7777");
})