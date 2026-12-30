const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const dbPath = path.join(__dirname, "../data/db.json");
const readDB = () => JSON.parse(fs.readFileSync(dbPath, "utf-8"));
const writeDB = (data) =>
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
class ProductModel {
  static findAll({ limit = 10, offset = 0, gender }) {
    const db = readDB();

    let products = db.products;

    // Filtramos por género, si existe

    if (gender) {
      products = products.filter((p) => p.gender === gender);
    }

    // Calculamos el total antes de aplicar la paginación

    const count = products.length;

    // Convertimos los parámetros a números

    const pageSize = Number(limit) || 10;

    const start = Number(offset) || 0;

    // Aplicamos la paginación

    const paginatedProducts = products.slice(start, start + pageSize);

    return {
      count,

      pages: Math.ceil(count / pageSize),

      products: paginatedProducts,
    };
  }
  static findByTerm(term) {
    const db = readDB();
    return db.products.find(
      (p) => p.id === term || p.slug === term.toLowerCase(),
    );
  }
  static create(productData) {
    const db = readDB();
    const newProduct = { id: uuidv4(), ...productData };
    db.products.push(newProduct);
    writeDB(db);
    return newProduct;
  }
  static update(idOrSlug, updateData) {
    const db = readDB();
    const index = db.products.findIndex(
      (p) => p.slug === idOrSlug || String(p.id) === String(idOrSlug),
    );
    if (index === -1) return null;
    const { id, ...safeData } = updateData;
    db.products[index] = { ...db.products[index], ...safeData };
    writeDB(db);
    return db.products[index];
  }
  static delete(id) {
    const db = readDB();
    const initialLength = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);
    if (db.products.length === initialLength) return false;
    writeDB(db);
    return true;
  }
}
module.exports = ProductModel;
