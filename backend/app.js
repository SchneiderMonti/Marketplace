const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

// DB setup
const db = require("./services/database.js");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie-parser setup
const cookieParser = require("cookie-parser");
app.use(cookieParser());

// Serve uploaded images (this remains untouched)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// THIS IS NEEDED FOR THE CAMPUS CLOUD INSTANCE

// const frontendPath = path.join(__dirname, 'frontend', 'dist');
// app.use(express.static(frontendPath));

// My API routes
const indexRouter = require("./routes/index.js");
const usersRouter = require("./routes/users.js");
const miniatureRouter = require("./routes/miniature.js");

// Cors setup (can be left in when deploying a server on one instance)
const cors = require("cors");
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// My Routes
app.use("/api", indexRouter);
app.use("/api/minis", miniatureRouter);
app.use('/api/users', usersRouter);


// NEEDED FOR THE CAMPUS CLOUD INSTANCE

// React fallback for client-side routing
// app.use((req, res, next) => {
//     res.sendFile(path.join(frontendPath, 'index.html'));
// });


// Error handler - actually handle errors via frontend so not needed.
function errorHandler(err, req, res, next) {
    console.error(err.stack);
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error'
    });
}

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});