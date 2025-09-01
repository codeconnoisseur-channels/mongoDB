const express = require("express");

const {
  newUser,
  allUser,
  oneUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const router = express.Router();

router.post("/user", newUser);
router.get("/user", allUser);
router.get("/user/:id", oneUser);
router.patch("/user/:id", updateUser);
router.delete("/user/:id", deleteUser);

module.exports = router;
