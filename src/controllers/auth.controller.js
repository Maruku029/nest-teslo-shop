const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/user.model");
const JWT_SECRET = "EsteEsMiSeedSecretoParaDesarrollo123";
const generateJWT = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: "2h" });
};
const login = (req, res) => {
  const { email, password } = req.body;
  const user = UserModel.findByEmail(email);
  if (!user) {
    return res.status(401).json({ message: "Credenciales no válidas (email)" });
  }
  const validPassword = bcrypt.compareSync(password, user.password);
  if (!validPassword) {
    return res
      .status(401)
      .json({ message: "Credenciales no válidas (password)" });
  }
  // Eliminamos el hash de la contraseña antes de responder a Angular
  const { password: _, ...userWithoutPassword } = user;
  res.json({
    user: { isActive: true, ...userWithoutPassword },
    token: generateJWT(user.id),
  });
};
const register = (req, res) => {
  const { email, password, fullName } = req.body;
  if (UserModel.findByEmail(email)) {
    return res.status(400).json({ message: "El correo ya está registrado" });
  }
  const newUser = UserModel.create({ email, password, fullName });
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({
    user: userWithoutPassword,
    token: generateJWT(newUser.id),
  });
};
const checkAuthStatus = (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token no proporcionado" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const { id } = jwt.verify(token, JWT_SECRET);
    const user = UserModel.findById(id);
    if (!user) {
      return res
        .status(401)
        .json({ message: "Token no válido - usuario no existe" });
    }
    const { password: _, ...userWithoutPassword } = user;
    res.json({
      user: { isActive: true, ...userWithoutPassword },
      token: generateJWT(user.id),
    });
  } catch (error) {
    res.status(401).json({ message: "Token no válido" });
  }
};
module.exports = { login, register, checkAuthStatus };
