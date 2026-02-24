const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json()); // Important: This parses JSON body!

// Ensure the data directory exists
const dataFilePath = path.join(__dirname, 'data', 'products.json');
fs.mkdirSync(path.dirname(dataFilePath), { recursive: true });

app.post('/api/products', (req, res) => {
  const product = req.body;

  fs.readFile(dataFilePath, 'utf8', (err, data) => {
    const products = err ? [] : JSON.parse(data || '[]');

    products.push(product);

    fs.writeFile(dataFilePath, JSON.stringify(products, null, 2), err => {
      if (err) {
        return res.status(500).json({ message: 'Error saving product.' });
      }
      res.status(201).json({ message: 'Product saved successfully.' });
    });
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
