const express = require("express");
const router = express.Router();
const {
  getAllCashBooks,
  createOrUpdateCashBook,
} = require("../controllers/cashBookController");

// GET all entries
router.get("/cashbook", getAllCashBooks);

// POST create or update today's entry
router.post("/cashbook", createOrUpdateCashBook);

module.exports = router;
