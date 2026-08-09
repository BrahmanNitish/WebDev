// Function to place order via Express API endpoint
async function createLaundryOrder(orderPayload) {
    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderPayload)
        });

        const result = await response.json();
        
        if (result.success) {
            console.log("Order Placed Successfully! Tracking ID:", result.order.orderId);
            return result.order;
        } else {
            console.error("Error from Server:", result.message);
        }
    } catch (error) {
        console.error("Network Error:", error);
    }
}
