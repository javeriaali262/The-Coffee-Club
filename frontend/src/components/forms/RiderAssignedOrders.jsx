// Rider ke assigned orders load karne wala API helper import hai.
import { useEffect, useState } from 'react';
import { getAssignedRiderOrders } from '../../services/api';

// Logged-in rider ke assigned orders ki list/table dikhata hai.
function RiderAssignedOrders() {
  // Assigned orders, loading status aur load error ko screen ke liye rakhta hai.
  const [orders, setOrders] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);

  // Page khulte hi rider ke orders backend se load karta hai.
  useEffect(() => {
    async function loadAssignedOrders() {
      try {
        const result = await getAssignedRiderOrders();
        setOrders(result.data);
      } catch (error) {
        console.error('Error fetching assigned rider orders:', error);
        setLoadError(error.response?.data?.message || 'Unable to load your assigned orders.');
      } finally {
        setLoading(false);
      }
    }

    loadAssignedOrders();
  }, []);

  // Loading, error, empty message ya orders table mein se aik dikhata hai.
  return (
    <div className="admin-card mx-auto mb-4">
      <h3 className="mb-4">My Assigned Orders</h3>
      {loading ? (
        <p className="mb-0">Loading your assigned orders...</p>
      ) : loadError ? (
        <p className="text-danger mb-0" role="alert">{loadError}</p>
      ) : orders.length === 0 ? (
        <p className="mb-0">No orders have been assigned to you yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Customer</th>
                <th scope="col">Item</th>
                <th scope="col">Address</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.orderId}>
                  <td>{order.orderId}</td>
                  <td>{order.name}</td>
                  <td>{order.item} x {order.quantity}</td>
                  <td>{order.address}</td>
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

export default RiderAssignedOrders;
