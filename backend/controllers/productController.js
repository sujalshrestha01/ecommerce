import Product from "../models/Product.js";

export const addProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};

export const getProducts = async (req, res) => {
  const products = await Product.find({ name: { $regex: req.query.search || "", $options: "i" } });
  res.json(products);
};

// New: Get individual product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};