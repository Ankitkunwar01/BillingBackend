// admin side controller functions

const CashBook = require("../models/cashbook.model.js");

// Get all cashbook entries (newest first)
const getAllCashBooks = async (req, res) => {
  try {
    const rows = await CashBook.find().sort({ date: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



const createOrUpdateCashBook = async (req, res) => {
  let { date, opening, withdrawal, closing } = req.body;
console.log(req.body)
  try {
    // Validation
    if (!date) return res.status(400).json({ message: "date is required" });
    if (withdrawal === undefined || withdrawal === null)
      return res.status(400).json({ message: "withdrawal is required" });

    // Convert to numbers safely
    withdrawal = Number(withdrawal);
    if (isNaN(withdrawal)) withdrawal = 0;

    // 2️⃣ Determine opening
    opening = opening !== undefined && opening !== null ? Number(opening) : undefined;
    if (opening === undefined || isNaN(opening)) {
      const latest = await CashBook.findOne().sort({ date: -1 });
      opening = latest ? latest.closing : 0;
    }

    // 3️⃣ Determine closing
    closing = closing !== undefined && closing !== null ? Number(closing) : opening - withdrawal;

    // 4️⃣ Check if entry exists for today
    let row = await CashBook.findOne({ date });

    if (row) {
      row.opening = opening;
      row.withdrawal = withdrawal;
      row.closing = closing;
      await row.save();
      return res.json({ message: "Updated successfully", row });
    }

    // 5️⃣ Create new entry
    row = new CashBook({ date, opening, withdrawal, closing });
    await row.save();
    res.status(201).json({ message: "Created successfully", row });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllCashBooks, createOrUpdateCashBook };
