const { Router } = require("express");
const multer = require("multer");
const path = require("path");
const { v4: uuid } = require("uuid");

const router = Router();
const storage = multer.diskStorage({
  destination: path.join(__dirname, "..", "..", "public", "products"),
  filename: (_req, file, callback) => {
    callback(null, `${uuid()}${path.extname(file.originalname).toLowerCase()}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!file.mimetype.startsWith("image/")) {
      callback(new Error("Solo se permiten archivos de imagen."));
      return;
    }

    callback(null, true);
  },
});

router.post("/product", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No se recibió una imagen." });
  }

  return res.status(201).json({ fileName: req.file.filename });
});

module.exports = router;
