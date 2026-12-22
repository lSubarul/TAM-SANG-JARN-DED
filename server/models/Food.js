const mongoose = require("mongoose");

const optionItemSchema = new mongoose.Schema(
    {
        label: { type: String, required: true, trim: true },
        price: { type: Number, default: 0, min: 0 }
    },
    { _id: false }
);

const foodSchema = new mongoose.Schema(
    {
        id: { type: Number, required: true, unique: true },
        name: { type: String, required: true, trim: true },
        nameEn: { type: String, default: "", trim: true },
        price: { type: Number, required: true, min: 0 },
        category: { type: String, required: true, trim: true },
        emoji: { type: String, default: "🍽️" },
        image: { type: String, default: "" },
        popular: { type: Boolean, default: false },
        options: { type: [optionItemSchema], default: [] }
    },
    { timestamps: true }
);

module.exports = mongoose.models.Food || mongoose.model("Food", foodSchema);