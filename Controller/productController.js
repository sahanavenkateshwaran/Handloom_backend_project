import Product from "../Model/productModel.js";

/* ➕ ADD PRODUCT */
export const addProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    await Product.addProduct({
      user_id: req.userId,
      name,
      price,
      description,
    });

    res.status(201).json({ message: "Product added" });
  } catch (err) {
    console.error("❌ ADD PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed to add product" });
  }
};

/* 📦 GET ALL PRODUCTS */
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.getAllProducts();
    res.status(200).json(products);
  } catch (err) {
    console.error("❌ GET PRODUCTS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

/* ❌ DELETE PRODUCT */
export const deleteProduct = async (req, res) => {
  try {
    await Product.deleteProduct(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error("❌ DELETE PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed to delete product" });
  }
};
