import db from "../DB/db.js";
import { hashPassword, comparePassword } from "../Utils/hash.js";
import { generateToken } from "../Utils/token.js";

/* REGISTER */
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log("REGISTER HIT:", req.body);

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // 🔍 Check email exists
    const [existingUser] = await db.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(409).json({ message: "Email already exists" });
    }

    // 🔐 Hash password
    const hashedPassword = hashPassword(password);

    // 📝 Insert user
    const [result] = await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );

    const token = generateToken(result.insertId);

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: result.insertId,
        name,
        email
      }
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    return res.status(500).json({ message: "Registration failed" });
  }
};



/* LOGIN */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: "User not found" });
    }

    const user = users[0];

    const isMatch = comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = generateToken(user.id);

    return res.json({ token });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({ message: "Login failed" });
  }
};

/* UPDATE USER ✅ */
export const updateUser = (req, res) => {
  const { name, email } = req.body;

  User.updateUser(req.userId, { name, email }, () => {
    res.json({ message: "User updated successfully" });
  });
};

/* DELETE USER ✅ */
export const deleteUser = (req, res) => {
  User.deleteUser(req.userId, () => {
    res.json({ message: "User deleted successfully" });
  });
};
