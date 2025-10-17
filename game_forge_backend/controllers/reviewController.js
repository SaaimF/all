const { reviewSchema } = require("../validation/reviewValidation");
const Review = require("../models/Review");
const User = require("../models/User");
const Role = require("../models/Role");

exports.submitReview = async (req, res) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const { reviewed_id, rating, comment } = req.body;
  const reviewer_id = req.user.id; // assuming JWT middleware sets req.user

  try {
    const reviewer = await User.findByPk(reviewed_id, {
    include: {
    model: Role,
    as: "roles",
    attributes: ["name"],
    through: { attributes: [] },
    },
    });

    if (!reviewer) {
      return res.status(404).json({ message: "User not found" });
    }
    const existingReview = await Review.findOne({
      where: { reviewed_id, reviewer_id }
    });

    if (existingReview) {
      return res.status(400).json({ message: "You have already reviewed this seller." });
    }

    const review = await Review.create({
      reviewed_id,
      reviewer_id,
      rating,
      comment
    });

    res.status(201).json({ message: "Review submitted", review });
  } catch (err) {
    console.error("Submit review error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};