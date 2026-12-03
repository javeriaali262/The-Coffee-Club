// Form validation, message state aur profile update API ke helpers import hain.
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { updateAdminProfile } from '../../services/api';

// Save se pehle naam, email aur phone number check karta hai.
const profileSchema = z.object({
  name: z.string().trim().min(1, 'Full name is required.'),
  email: z.email('Enter a valid email address.'),
  phone: z.string().trim().min(1, 'Phone number is required.'),
});

// Admin ko apni profile details edit karne ka form dikhata hai.
function AdminChangeProfile() {
  // Success ya error ka response dikhane ke liye state.
  const [message, setMessage] = useState(null);
  // Register profile inputs and use the Zod schema to validate submissions.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(profileSchema) });

  // Profile update karne se pehle current logged-in email leta hai.
  async function handleProfileUpdate(data) {
    const currentEmail = sessionStorage.getItem('adminEmail');
    // Session mein email na ho to dobara login karne ko kehta hai.
    if (!currentEmail) {
      setMessage({ type: 'danger', text: 'Please log in again before changing your profile.' });
      return;
    }

    try {
      // Form details aur purana email backend ko bhejta hai.
      const result = await updateAdminProfile({ ...data, currentEmail });
      // Naya email session mein rakh kar success message dikhata hai.
      sessionStorage.setItem('adminEmail', result.data.email);
      setMessage({ type: 'success', text: result.data.message });
    } catch (error) {
      // API failure log karke user ko error message dikhata hai.
      console.error('Error updating admin profile:', error);
      setMessage({ type: 'danger', text: error.response?.data?.message || 'Unable to update admin profile.' });
    }
  }

  // Validated profile form aur har field ki error screen par dikhata hai.
  return (
    <div className="admin-card mx-auto mb-4" style={{ maxWidth: '500px' }}>
      <h3 className="mb-4">Admin: Change Profile</h3>
      <form noValidate onSubmit={handleSubmit(handleProfileUpdate)}>
        <div className="mb-3">
          <label htmlFor="adminProfileName" className="form-label">Full Name</label>
          <input type="text" className="form-control" id="adminProfileName" {...register('name')} />
          {errors.name && <div className="text-danger">{errors.name.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="adminProfileEmail" className="form-label">Email</label>
          <input type="email" className="form-control" id="adminProfileEmail" {...register('email')} />
          {errors.email && <div className="text-danger">{errors.email.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="adminProfilePhone" className="form-label">Phone Number</label>
          <input type="tel" className="form-control" id="adminProfilePhone" {...register('phone')} />
          {errors.phone && <div className="text-danger">{errors.phone.message}</div>}
        </div>
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        <button type="submit" className="btn btn-coffee">Save Changes</button>
      </form>
    </div>
  );
}

export default AdminChangeProfile;