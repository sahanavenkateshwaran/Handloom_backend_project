import db from "../DB/db.js";

const Product = {
  // ➕ Add product
  addProduct: async (data) => {
    const sql =
      "INSERT INTO products (user_id, name, price, description) VALUES (?,?,?,?)";

    const [result] = await db.query(sql, [
      data.user_id,
      data.name,
      data.price,
      data.description,
    ]);

    return result;
  },

  // 📦 Get all products
  getAllProducts: async () => {
    const [rows] = await db.query("SELECT * FROM products");
    return rows;
  },

  // ❌ Delete product
  deleteProduct: async (id) => {
    const [result] = await db.query(
      "DELETE FROM products WHERE id = ?",
      [id]
    );

    return result;
  },
};

export default Product;
