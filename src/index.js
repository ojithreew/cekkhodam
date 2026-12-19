const express = require("express");
const path = require("path");
const khodamRouter = require("./routes/khodam");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/khodam", khodamRouter);

app.get("/", (req, res) => res.redirect("/khodam"));

app.get("/khodam", (req, res) => {
  res.render("cek");
});

app.get("/khodam/aduan", (req, res) => {
  res.render("adu");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;