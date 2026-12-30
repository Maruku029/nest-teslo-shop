const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");
const dbPath = path.join(__dirname, "../data/db.json");
const readDB = () => JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
class UserModel {
  static findByEmail(email) {
    const db = readDB();
    return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }
  static findById(id) {
    const db = readDB();
    return db.users.find((u) => u.id === id);
  }
  static create({ email, password, fullName }) {
    const db = readDB();
    const newUser = {
      id: uuidv4(),
      email: email.toLowerCase(),
      fullName,
      password: bcrypt.hashSync(password, 10),
      isActive: true,
      roles: ["user"],
    };
    db.users.push(newUser);
    writeDB(db);
    return newUser;
  }
}
module.exports = UserModel;
