const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "./files" });

app.get("/upload", (req, res) => {
  res.send("Hello World");
});

app.post("/upload", upload.single("file"), (req, res) => {
  console.log(req.file);
  const data = {
    ...req.body,
    fileName: req.file.filename,
    link: `files/${req.file.filename}`,
  };
  fs.writeFileSync("./data.json", JSON.stringify(data));
  res.json({
    message: "Upload successful",
    path: `/files/${req.file.name}`,
  });
});

app.get("/image", (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data.json"));
  res.json(data);
});

app.use("/files", express.static("files"));

app.listen(3001, () => {
  console.log("Server running on port " + 3001);
});
