const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/hello", (req, res) => {
  res.json({ message: "Halo dari portfolio DevOps!" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server jalan di port ${PORT}`);
  });
}

module.exports = app;