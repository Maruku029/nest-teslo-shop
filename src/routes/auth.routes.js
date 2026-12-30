const { Router } = require("express");
const {
  login,
  register,
  checkAuthStatus,
} = require("../controllers/auth.controller");
const router = Router();
router.post("/login", login);
router.post("/register", register);
router.get("/check-status", checkAuthStatus);
module.exports = router;
