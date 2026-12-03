// Rider ke assigned orders lane, delivery save aur form validate karne ke helpers.
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { dropOrder, getAssignedRiderOrders } from '../../services/api';

// Delivery details check karta aur jama payment ko zero ya zyada rakhta hai.
const dropOrderSchema = z.object({
  order: z.string().min(1, 'Select an order.'),
  customerName: z.string().trim().min(1, 'Customer name is required.'),
  address: z.string().trim().min(1, 'Drop address is required.'),
  time: z.string().min(1, 'Drop time is required.'),
  payment: z.string().min(1, 'Payment amount is required.').refine((value) => Number(value) >= 0, 'Payment must be 0 or more.'),
});

// Rider ko assigned order delivery ke baad confirm karne deta hai.
function RiderDropOrder() {
  // Orders, loading error aur delivery confirmation message ka UI state.
  const [orders, setOrders] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [message, setMessage] = useState(null);

  // Page khulte hi rider ke assigned orders backend se load karta hai.
  useEffect(() => {
    async function loadOrders() {
      try {
        const result = await getAssignedRiderOrders();
        setOrders(result.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
        setLoadError(error.response?.data?.message || 'Unable to load orders.');
      }
    }

    loadOrders();
  }, []);

  // Drop-off confirm karne se pehle tamam fields validate karta hai.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(dropOrderSchema),
    defaultValues: { payment: '' },
  });

  // Delivery details backend ko bhej kar order complete mark karta hai.
  async function handleOrderDrop(data) {
    try {
      // Payment ko number mein badal kar delivery details API ko bhejta hai.
      const result = await dropOrder(data.order, {
        customerName: data.customerName,
        address: data.address,
        time: data.time,
        payment: Number(data.payment),
      });
      setMessage({ type: 'success', text: result.data.message });
    } catch (error) {
      // Confirmation fail ho to error log karke message dikhata hai.
      console.error('Error confirming delivery:', error);
      setMessage({ type: 'danger', text: error.response?.data?.message || 'Unable to confirm delivery.' });
    }
  }

  // Assigned order aur delivery details ke input fields render karta hai.
  return (
    <div className="admin-card mx-auto mb-4" style={{ maxWidth: '500px' }}>
      <h3 className="mb-4">Rider: Drop Order</h3>
      <form noValidate onSubmit={handleSubmit(handleOrderDrop)}>
        <div className="mb-3">
          <label htmlFor="riderDropOrder" className="form-label">Select Order</label>
          <select className="form-select" id="riderDropOrder" {...register('order')}>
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
          <label htmlFor="riderDropName" className="form-label">Customer Name</label>
          <input type="text" className="form-control" id="riderDropName" placeholder="Enter customer name" {...register('customerName')} />
          {errors.customerName && <div className="text-danger">{errors.customerName.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="riderDropAddress" className="form-label">Drop Address</label>
          <input type="text" className="form-control" id="riderDropAddress" placeholder="House no, street, city" {...register('address')} />
          {errors.address && <div className="text-danger">{errors.address.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="riderDropTime" className="form-label">Drop Time</label>
          <input type="time" className="form-control" id="riderDropTime" {...register('time')} />
          {errors.time && <div className="text-danger">{errors.time.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="riderDropPayment" className="form-label">Payment Collected (Rs.)</label>
          <input type="number" className="form-control" id="riderDropPayment" placeholder="e.g. 900" {...register('payment')} />
          {errors.payment && <div className="text-danger">{errors.payment.message}</div>}
        </div>
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        <button type="submit" className="btn btn-coffee">Confirm Drop</button>
      </form>
    </div>
  );
}

export default RiderDropOrder;