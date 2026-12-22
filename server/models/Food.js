const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
    {
        id: { type: Number, required: true, unique: true },
        name: { type: String, required: true, trim: true },
        nameEn: { type: String, default: "", trim: true },
        price: { type: Number, required: true, min: 0 },
        category: { type: String, required: true, trim: true },
        emoji: { type: String, default: "🍽️" },
        image: { type: String, default: "" },
        popular: { type: Boolean, default: false }
    },
    { timestamps: true }
);

module.exports = mongoose.models.Food || mongoose.model("Food", foodSchema);