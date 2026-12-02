const express = require("express");
const {
  getAllItems,
  createItem,
  updateItem,
  deleteItem,
  getItemById,
} = require("../controller/ItemController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getAllItems);
router.post("/", protect, createItem);
router.get("/:id", protect, getItemById);
router.put("/:id", protect, updateItem);
router.delete("/:id", protect, deleteItem);

module.exports = router;