const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.use(express.json());

const API_KEY = "METE_API_KEY_OU";

// verify ID
app.post("/check", async (req, res) => {
  const { user_id } = req.body;

  const response = await fetch("https://api.founise.com/check_user", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      user_id,
      api_key: API_KEY
    })
  });

  const data = await response.json();
  res.json(data);
});

// order diamonds
app.post("/order", async (req, res) => {
  const { user_id, product_id } = req.body;

  const response = await fetch("https://api.founise.com/order", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      user_id,
      product_id,
      api_key: API_KEY
    })
  });

  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => console.log("Server started"));
