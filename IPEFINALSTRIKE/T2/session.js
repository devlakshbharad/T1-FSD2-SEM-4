const express = require("express");
const session = require("express-session");

const app = express();

app.use(express.static(__dirname, {
    index: "session.html"
}));

app.use(session({
    secret: "lju1",
    resave: false,
    saveUninitialized: false
}));

app.get("/savesession", (req, res) => {
    req.session.name = req.query.name;
    res.redirect("/fetchsession");
});

app.get("/fetchsession", (req, res) => {
    res.send(`
        <h1>${req.session.name}</h1>
        <a href="/deletesession">LOG OUT</a>
    `);
});

app.get("/deletesession", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/");
    });
});

app.listen(5009, () => {
    console.log("Server running at http://localhost:5009");
});