import { db, auth } from "./firebase-config.js";
import { collection, onSnapshot, query, orderBy, updateDoc, doc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { signOut } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

const tableBody = document.getElementById('ordersTableBody');
const searchBar = document.getElementById('searchBar');
let allOrders = [];

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    signOut(auth).then(() => window.location.href = "login.html");
});

// Real-time Order Listener
const q = query(collection(db, "orders"), orderBy("timestamp", "desc"));

onSnapshot(q, (snapshot) => {
    allOrders = [];
    snapshot.docs.forEach(doc => {
        allOrders.push({ id: doc.id, ...doc.data() });
    });
    updateStats();
    renderTable(allOrders);
});

// Render Table
function renderTable(orders) {
    tableBody.innerHTML = "";
    orders.forEach(order => {
        const date = order.timestamp ? order.timestamp.toDate().toLocaleString() : 'Just now';
        const row = `
            <tr>
                <td>${date}</td>
                <td>${order.name}<br><small>${order.phone}</small></td>
                <td>${order.quantity}x ${order.flavor} (${order.size})</td>
                <td><span style="padding: 5px 10px; background: ${order.orderType === 'Delivery' ? '#e3f2fd' : '#fff3e0'}; border-radius: 4px;">${order.orderType}</span></td>
                <td>
                    <select onchange="updateStatus('${order.id}', this.value)" class="status-select" style="background: ${getStatusColor(order.status)}">
                        <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="In Progress" ${order.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                        <option value="Out for Delivery" ${order.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
                        <option value="Completed" ${order.status === 'Completed' ? 'selected' : ''}>Completed</option>
                        <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
                <td><button onclick="viewOrder('${order.id}')" style="padding: 5px 10px; cursor: pointer;">View</button></td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Stats Calculation
function updateStats() {
    document.getElementById('totalOrders').innerText = allOrders.length;
    document.getElementById('pendingOrders').innerText = allOrders.filter(o => o.status === 'Pending').length;
    document.getElementById('qtySold').innerText = allOrders.reduce((sum, order) => sum + order.quantity, 0);
}

// Helper: Status Colors
function getStatusColor(status) {
    switch(status) {
        case 'Pending': return '#ffebee';
        case 'Completed': return '#e8f5e9';
        case 'In Progress': return '#fffde7';
        default: return '#f5f5f5';
    }
}

// Search Filter
searchBar.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allOrders.filter(o => 
        o.name.toLowerCase().includes(term) || o.phone.includes(term)
    );
    renderTable(filtered);
});

// Expose functions to window (for HTML attributes)
window.updateStatus = async (id, newStatus) => {
    const orderRef = doc(db, "orders", id);
    await updateDoc(orderRef, { status: newStatus });
};

window.viewOrder = (id) => {
    const order = allOrders.find(o => o.id === id);
    if (!order) return;
    
    const detailsHtml = `
        <p><strong>Name:</strong> ${order.name}</p>
        <p><strong>Phone:</strong> ${order.phone}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <hr style="margin: 10px 0">
        <p><strong>Item:</strong> ${order.flavor} Popcorn</p>
        <p><strong>Size:</strong> ${order.size}</p>
        <p><strong>Quantity:</strong> ${order.quantity}</p>
        <p><strong>Notes:</strong> ${order.notes || "None"}</p>
    `;
    document.getElementById('modalDetails').innerHTML = detailsHtml;
    document.getElementById('orderModal').style.display = "flex";
};

// Modal Close Logic
document.querySelector('.close').onclick = () => {
    document.getElementById('orderModal').style.display = "none";
};
window.onclick = (event) => {
    if (event.target == document.getElementById('orderModal')) {
        document.getElementById('orderModal').style.display = "none";
    }
};