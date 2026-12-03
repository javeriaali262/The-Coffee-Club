// Logged-in customer ke orders laane ke liye API helper import hai.
import { useEffect, useState } from 'react';
import { getMyOrders } from '../../services/api';

// Customer ke apne orders ki table dikhata hai.
function CustomerViewOrders() {
  // Orders, error aur loading status ko UI mein istemal karne ke liye rakhta hai.
  const [orders, setOrders] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);

  // Page khulne par customer ke orders server se load karta hai.
  useEffect(() => {
    async function loadOrders() {
      try {
        const result = await getMyOrders();
        setOrders(result.data);
      } catch (error) {
        console.error('Error fetching customer orders:', error);
        setLoadError(error.response?.data?.message || 'Unable to load your orders.');
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  // Loading, error, khaali list ya orders table mein se sahi view dikhata hai.
  return (
    <div className="admin-card mx-auto mb-4">
      <h3 className="mb-4">My Orders</h3>
      {loading ? (
        <p className="mb-0">Loading your orders...</p>
      ) : loadError ? (
        <p className="text-danger mb-0" role="alert">{loadError}</p>
      ) : orders.length === 0 ? (
        <p className="mb-0">You have not placed any orders yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Item</th>
                <th scope="col">Quantity</th>
                <th scope="col">Total (Rs.)</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.orderId}>
                  <td>{order.orderId}</td>
                  <td>{order.item}</td>
                  <td>{order.quantity}</td>
                  <td>{order.totalPrice}</td>
                  <td>{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default CustomerViewOrders;
