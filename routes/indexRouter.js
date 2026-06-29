const {Router} = require("express");

const indexRouter = Router();

const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date(),
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date(),
    },
];

indexRouter.get("/", (req,res) => {
    res.render("index", { messages });
});

indexRouter.get("/new",(req,res) => {
    res.render("form");
});

indexRouter.post("/new",(req,res) => {
    const newMessage = {
        text: req.body.message,
        user: req.body.author,
        added: new Date(),
    }

    messages.push(newMessage);

    res.redirect("/");

});

module.exports = indexRouter;