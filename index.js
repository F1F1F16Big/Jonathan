const express = require('express');

const app = express();

const port = 3000; 

const products = [

  {id: 4, name: "Powerbank", price: 35500},
  {id: 3, name: "Mouse", price: 30000},
  {id: 5, name: "Headphone", price: 25000},
  {id: 2, name: "Flashdrive", price: 10000},
  {id: 7, name: "MicroSD", price: 12000}
]

app.get("/", (req, res) => {
  res.send("Products API is running");
});

app.get("/about", (req, res) => {
  res.send("About this API");
}); 

app.get("/products", (req, res) => {
  res.status(200).json(products);
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 