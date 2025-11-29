import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const orderForm = document.getElementById('orderForm');
const orderType = document.getElementById('orderType');
const addressField = document.getElementById('addressField');
const addressInput = document.getElementById('address');

// Toggle Address Field
orderType.addEventListener('change', (e) => {
    if (e.target.value === 'Pickup') {
        addressField.classList.add('hidden');
        addressInput.removeAttribute('required');
    } else {
        addressField.classList.remove('hidden');
        addressInput.setAttribute('required', 'true');
    }
});

// Handle Submit
orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = orderForm.querySelector('button');
    submitBtn.innerText = "Processing...";
    submitBtn.disabled = true;

    const orderData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        orderType: orderType.value,
        address: orderType.value === 'Delivery' ? addressInput.value : "N/A (Pickup)",
        size: document.getElementById('size').value,
        flavor: document.getElementById('flavor').value,
        quantity: parseInt(document.getElementById('quantity').value),
        notes: document.getElementById('notes').value,
        status: "Pending",
        timestamp: serverTimestamp()
    };

    try {
        await addDoc(collection(db, "orders"), orderData);
        alert("🍿 Order placed successfully! We will contact you shortly.");
        orderForm.reset();
        // Reset view
        addressField.classList.remove('hidden');
    } catch (error) {
        console.error("Error adding document: ", error);
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.innerText = "Place Order";
        submitBtn.disabled = false;
    }
});