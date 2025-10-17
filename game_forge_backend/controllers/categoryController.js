const Category = require('../models/Category');

exports.createCategory = async (req, res) => {
  const { name } = req.body;
  try {
    const existing = await Category.findOne({ where: { name } });
    if (existing) return res.status(400).json({ message: "Category already exists" });

    const category = await Category.create({ name });
    res.status(201).json({ message: "Category created", category });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ message: "Failed to get categories", error: err.message });
  }
};