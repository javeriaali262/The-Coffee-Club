import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  assignRiderToOrder,
  getOrders,
  getRiders,
  updateOrderStatus,
} from '../../services/api';

// Require an order and status selection before updating an order.
const orderSchema = z.object({
  order: z.string().min(1, 'Select an order.'),
  status: z.string().min(1, 'Select an order status.'),
});

function AdminManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [message, setMessage] = useState(null);
  const [riders, setRiders] = useState([]);
  const [riderLoadError, setRiderLoadError] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [selectedRiderId, setSelectedRiderId] = useState('');
  const [assignmentMessage, setAssignmentMessage] = useState(null);

  useEffect(() => {
    async function loadOrders() {
      try {
        const [ordersResult, ridersResult] = await Promise.all([getOrders(), getRiders()]);
        setOrders(ordersResult.data);
        setRiders(ridersResult.data);
      } catch (error) {
        console.error('Error fetching orders or riders:', error);
        const errorMessage = error.response?.data?.message || 'Unable to load orders and riders.';
        setLoadError(errorMessage);
        setRiderLoadError(errorMessage);
      }
    }

    loadOrders();
  }, []);

  async function handleRiderAssignment(event) {
    event.preventDefault();
    try {
      const result = await assignRiderToOrder(selectedOrderId, selectedRiderId);
      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order.orderId === selectedOrderId ? result.data.order : order
        )
      );
      setAssignmentMessage({ type: 'success', text: result.data.message });
    } catch (error) {
      console.error('Error assigning rider:', error);
      setAssignmentMessage({
        type: 'danger',
        text: error.response?.data?.message || 'Unable to assign this order.',
      });
    }
  }

  // Validate registered order fields before running the existing update action.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(orderSchema) });

  async function handleOrderUpdate(data) {
    try {
      const result = await updateOrderStatus(data.order, data.status);
      setOrders((currentOrders) =>
        currentOrders.map((order) => order.orderId === data.order ? result.data.order : order)
      );
      setMessage({ type: 'success', text: result.data.message });
    } catch (error) {
      console.error('Error updating order status:', error);
      setMessage({ type: 'danger', text: error.response?.data?.message || 'Unable to update order status.' });
    }
  }

  return (
    <div className="admin-card mx-auto mb-4" style={{ maxWidth: '500px' }}>
      <h3 className="mb-4">Admin: Manage Orders</h3>
      <form className="mb-4 pb-4 border-bottom" onSubmit={handleRiderAssignment}>
        <h4 className="h5 mb-3">Assign order to rider</h4>
        <div className="mb-3">
          <label htmlFor="adminAssignOrder" className="form-label">Order</label>
          <select
            className="form-select"
            id="adminAssignOrder"
            value={selectedOrderId}
            onChange={(event) => setSelectedOrderId(event.target.value)}
            required
          >
            <option value="">Choose an order...</option>
            {orders.map((order) => {
              const assignedRider = riders.find((rider) => rider._id === order.assignedRiderId);
              return (
                <option key={order.orderId} value={order.orderId}>
                  {order.name} - {order.item} ({assignedRider ? `Assigned: ${assignedRider.name}` : 'Unassigned'})
                </option>
              );
            })}
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="adminAssignRider" className="form-label">Rider</label>
          <select
            className="form-select"
            id="adminAssignRider"
            value={selectedRiderId}
            onChange={(event) => setSelectedRiderId(event.target.value)}
            required
          >
            <option value="">Choose a rider...</option>
            {riders.map((rider) => (
              <option key={rider._id} value={rider._id}>
                {rider.name} ({rider.email})
              </option>
            ))}
          </select>
          {riderLoadError && <div className="text-danger">{riderLoadError}</div>}
          {!riderLoadError && riders.length === 0 && (
            <div className="text-muted mt-1">No rider accounts found. Create a rider account first.</div>
          )}
        </div>
        {assignmentMessage && (
          <div className={assignmentMessage.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">
            {assignmentMessage.text}
          </div>
        )}
        <button type="submit" className="btn btn-coffee" disabled={!orders.length || !riders.length}>
          Assign Order
        </button>
      </form>
      <form noValidate onSubmit={handleSubmit(handleOrderUpdate)}>
        <div className="mb-3">
          <label htmlFor="adminOrderSelect" className="form-label">Select Order</label>
          <select className="form-select" id="adminOrderSelect" {...register('order')}>
            <option value="">Choose an order...</option>
            {orders.map((order) => (
              <option key={order.orderId} value={order.orderId}>
                {order.name} - {order.item} ({order.status})
              </option>
            ))}
          </select>
          {loadError && <div className="text-danger">{loadError}</div>}
          {errors.order && <div className="text-danger">{errors.order.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="adminOrderStatus" className="form-label">Order Status</label>
          <select className="form-select" id="adminOrderStatus" {...register('status')}>
            <option value="">Choose a status...</option>
            <option>Pending</option>
            <option>Preparing</option>
            <option>Ready for Delivery</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
          {errors.status && <div className="text-danger">{errors.status.message}</div>}
        </div>
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        <button type="submit" className="btn btn-coffee">Update Status</button>
      </form>
    </div>
  );
}

export default AdminManageOrders;