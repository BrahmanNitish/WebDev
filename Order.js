const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    orderId: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    items: [
        {
            serviceId: String,
            quantity: Number
        }
    ],
    totalAmount: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ['RECEIVED', 'WASHING', 'IRONING', 'OUT_FOR_DELIVERY', 'DELIVERED'],
        default: 'RECEIVED'
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
