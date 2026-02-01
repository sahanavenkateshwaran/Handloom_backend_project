import db from "../DB/db.js";

const User = {
  findByEmail: async (email) => {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    return rows;
  },

  createUser: async (data) => {
    const [result] = await db.query(
      "INSERT INTO users SET ?",
      data
    );
    return result;
  },

  updateUser: async (id, data) => {
    const [result] = await db.query(
      "UPDATE users SET name=?, email=? WHERE id=?",
      [data.name, data.email, id]
    );
    return result;
  },

  deleteUser: async (id) => {
    const [result] = await db.query(
      "DELETE FROM users WHERE id=?",
      [id]
    );
    return result;
  }
};

export default User;
