const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

app.use(express.static(path.join(__dirname, "public")));


app.use(express.json());
app.use(express.urlencoded({extended: true}));

const db = require("./services/database.js");
// const ws = require("./services/websockets.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const bodyParser = require("body-parser");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

const indexRouter = require("./routes/index.js");
const usersRouter = require("./routes/users.js");
const miniatureRouter = require("./routes/miniature.js");

const cors = require("cors");
app.use(cors({
    origin: "http://localhost:5173", // or your frontend origin
    credentials: true
}));


app.use("/", indexRouter);
app.use("/minis", miniatureRouter);
app.use('/users', usersRouter);

function errorHandler(err, req, res, next) {
    console.error(err.stack); // Optional: log server errors
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error'
    });
}

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Example app listening at http://127.0.0.1:${port}`);
});
