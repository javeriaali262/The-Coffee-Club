// Complaints load/update aur form validation ke helpers import hain.
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { getComplaints, updateComplaint } from '../../services/api';

// Complaint, action aur customer ko bhejne wala jawab required hain.
const complaintSchema = z.object({
  complaint: z.string().min(1, 'Select a complaint.'),
  action: z.string().min(1, 'Select an action.'),
  reply: z.string().trim().min(1, 'Please enter a reply to the customer.'),
});

// Admin ko complaints dekhne aur status/jawab update karne deta hai.
function AdminManageComplaints() {
  // Complaint list, load error aur update message ka UI state.
  const [complaints, setComplaints] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [message, setMessage] = useState(null);

  // Component khulte hi complaints backend se load karta hai.
  useEffect(() => {
    async function loadComplaints() {
      try {
        const result = await getComplaints();
        setComplaints(result.data);
      } catch (error) {
        console.error('Error fetching complaints:', error);
        setLoadError(error.response?.data?.message || 'Unable to load complaints.');
      }
    }

    loadComplaints();
  }, []);

  // Complaint update form ko Zod validation ke saath set karta hai.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(complaintSchema) });

  // Chuni hui complaint ka status aur customer reply save karta hai.
  async function handleComplaintUpdate(data) {
    try {
      // Action ke mutabiq status set karke update request bhejta hai.
      const result = await updateComplaint(data.complaint, {
        status: data.action === 'Resolve / Delete' ? 'Resolved' : 'In Review',
        reply: data.reply,
      });
      // Screen ki list mein sirf update hui complaint ko nayi details se badalta hai.
      setComplaints((currentComplaints) =>
        currentComplaints.map((complaint) =>
          complaint.complaintId === data.complaint ? result.data.complaint : complaint
        )
      );
      setMessage({ type: 'success', text: result.data.message });
    } catch (error) {
      // Update fail ho to error log karke user ko message dikhata hai.
      console.error('Error updating complaint:', error);
      setMessage({ type: 'danger', text: error.response?.data?.message || 'Unable to update complaint.' });
    }
  }

  // Complaint selection, action, reply, errors aur submit button render karta hai.
  return (
    <div className="admin-card mx-auto mb-4" style={{ maxWidth: '500px' }}>
      <h3 className="mb-4">Admin: Manage Complaints</h3>
      <form noValidate onSubmit={handleSubmit(handleComplaintUpdate)}>
        <div className="mb-3">
          <label htmlFor="adminComplaintSelect" className="form-label">Select Complaint</label>
          <select className="form-select" id="adminComplaintSelect" {...register('complaint')}>
            <option value="">Choose a complaint...</option>
            {complaints.map((complaint) => (
              <option key={complaint.complaintId} value={complaint.complaintId}>
                {complaint.name} - {complaint.type} ({complaint.status})
              </option>
            ))}
          </select>
          {loadError && <div className="text-danger">{loadError}</div>}
          {errors.complaint && <div className="text-danger">{errors.complaint.message}</div>}
          <div className="form-text">Choose the complaint you want to act on.</div>
        </div>
        <div className="mb-3">
          <label htmlFor="adminComplaintAction" className="form-label">Action</label>
          <select className="form-select" id="adminComplaintAction" {...register('action')}>
            <option value="">Choose an action...</option>
            <option>Process / Update</option>
            <option>Resolve / Delete</option>
          </select>
          {errors.action && <div className="text-danger">{errors.action.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="adminComplaintReply" className="form-label">Reply to Customer</label>
          <textarea className="form-control" id="adminComplaintReply" rows="3" placeholder="Write your reply" {...register('reply')}></textarea>
          {errors.reply && <div className="text-danger">{errors.reply.message}</div>}
        </div>
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        <button type="submit" className="btn btn-coffee">Submit</button>
      </form>
    </div>
  );
}

export default AdminManageComplaints;