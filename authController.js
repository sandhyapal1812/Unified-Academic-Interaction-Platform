const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  const { fullName, email, password, role } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const sql =
    "INSERT INTO users(full_name,email,password,role) VALUES(?,?,?,?)";

  db.query(
    sql,
    [fullName, email, hashed, role],
    (err, result) => {
      if (err) {
        return res.json(err);
      }

      res.json({
        message: "Signup successful"
      });
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (result.length === 0) {
        return res.json({
          message: "User not found"
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(
        password,
        user.password
      );

      if (!match) {
        return res.json({
          message: "Wrong password"
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role
        },
        process.env.JWT_SECRET
      );

      res.json({
        token,
        user
      });
    }
  );
};