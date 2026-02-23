const express = require("express");
const { signup, login, protected } = require("../controllers/authController");
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/protected", protected);
module.exports = router;