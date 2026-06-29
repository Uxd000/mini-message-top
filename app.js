const express = require("express");

const app = express();

const indexRouter = require("./routes/indexRouter");

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true}));

const PORT = 3000;

app.use("/", indexRouter);

app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
});