const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    nameEn: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    emoji: { type: String, default: "🍽️" },
    popular: { type: Boolean, default: false }
});

module.exports = mongoose.models.Food || mongoose.model("Food", foodSchema);