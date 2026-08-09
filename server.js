const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// In-Memory DB or Database Connection (MongoDB/PostgreSQL)
let orders = [];

const SERVICES = [
    { id: 'wash-fold', name: 'Wash & Fold', pricePerKg: 60 },
    { id: 'dry-clean', name: 'Dry Cleaning', pricePerPiece: 120 },
    { id: 'steam-iron', name: 'Steam Iron', pricePerPiece: 25 }
];

// GET: Fetch Available Services
app.get('/api/services', (req, res) => {
    res.status(200).json({ success: true, data: SERVICES });
});

// POST: Create a new Laundry Order
app.post('/api/orders', (req, res) => {
    const { customerName, phone, items, address } = req.body;

    if (!customerName || !phone || !items || items.length === 0) {
        return res.status(400).json({ success: false, message: 'Invalid payload or missing details.' });
    }

    // Backend calculation logic for security
    let totalAmount = 0;
    items.forEach(item => {
        const service = SERVICES.find(s => s.id === item.serviceId);
        if (service) {
            totalAmount += (service.pricePerKg || service.pricePerPiece) * item.quantity;
        }
    });

    const newOrder = {
        orderId: `LW-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName,
        phone,
        items,
        address,
        totalAmount,
        status: 'RECEIVED',
        createdAt: new Date().toISOString()
    };

    orders.push(newOrder);
    res.status(201).json({ success: true, message: 'Order created successfully', order: newOrder });
});

// GET: Track Order Status
app.get('/api/orders/:id', (req, res) => {
    const order = orders.find(o => o.orderId === req.params.id);
    if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.status(200).json({ success: true, order });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
