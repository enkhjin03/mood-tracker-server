const express = require("express");
const session = require("express-session");
const path = require("path");
const crypto = require("crypto");
const fs = require("fs");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET ||
        crypto.randomBytes(32).toString("hex"),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 3600000
    }
}));

const users = [
    {
        username: "test",
        password: "$2b$10$uZCZJWn9TRlzTyq5GTTd9.hyBolKgOsdlfuS5oXwD6qSAocPHIi7S",
        role: "user"
    },
    {
        username: "admin",
        password: "$2b$10$ztnIMVoh5x/1e6yWUbpDouXMAPqPu/v7Rcp3laYUAQ3UpGeg.CS3.",
        role: "admin"
    }
];

app.post("/api/login", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(
    u => u.username === username &&
         typeof password === "string" &&
         bcrypt.compareSync(password, u.password)
);

    if (!user) {
        return res.status(401).json({
            success: false
        });
    }

    req.session.regenerate(err => {
        if (err) {
            return res.status(500).json({
                success: false
            });
        }

        req.session.user = {
            username: user.username,
            role: user.role
        };

        res.json({ success: true });
    });
});

app.get("/api/status", (req, res) => {
    res.json({
        status: "success",
        message: "Mood Tracker Server is running"
    });
});

app.get("/api/user", (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            success: false
        });
    }

    res.json(req.session.user);
});

app.get("/api/moods", (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            success: false
        });
    }

    const username = req.session.user.username;
    const filePath = path.join(
        __dirname, "data", username + ".json"
    );

    try {
        const data = fs.readFileSync(filePath, "utf8");
        res.json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Data loading failed"
        });
    }
});

app.post("/api/moods", (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            success: false
        });
    }

    const username = req.session.user.username;
    const filePath = path.join(
        __dirname, "data", username + ".json"
    );

    if (!req.body || typeof req.body !== "object"
        || Array.isArray(req.body)) {
        return res.status(400).json({
            success: false
        });
    }

    try {
        fs.writeFileSync(
            filePath,
            JSON.stringify(req.body, null, 4),
            "utf8"
        );

        res.json({ success: true });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Data saving failed"
        });
    }
});

app.post("/api/logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.json({ success: true });
    });
});

app.use((req, res, next) => {
    if (
        req.path === "/login.html" ||
        req.session.user
    ) {
        return next();
    }

    res.redirect("/login.html");
});

app.use(express.static(
    path.join(__dirname, "public")
));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});