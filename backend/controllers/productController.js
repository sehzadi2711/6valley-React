const Product = require("../models/Product");

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    if (products.length > 0) {
      res.json(products);
    } else {
      res.json({ result: "No Product Found!!" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
