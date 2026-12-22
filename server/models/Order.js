const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        orderId: { type: String, required: true, unique: true },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true, default: null },
        customer: {
            name: { type: String, required: true },
            phone: { type: String, required: true },
            address: { type: String, required: true }
        },
        paymentMethod: { type: String, required: true },
        items: [
            {
                id: Number,
                name: String,
                price: Number,
                quantity: Number,
                selectedOptions: [{ label: String, price: Number }],
                note: String
            }
        ],
        subtotal: { type: Number, required: true },
        shipping: { type: Number, required: true },
        total: { type: Number, required: true },
        status: { type: String, default: "pending" }
    },
    { timestamps: true }
);

module.exports = mongoose.models.Order || mongoose.model("Order", orderSchema);