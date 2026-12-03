import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { signupRider } from '../../services/api';

const signupSchema = z.object({
  name: z.string().trim().min(1, 'Full name is required.'),
  email: z.email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  confirmPassword: z.string().min(8, 'Confirm your password.'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match.',
  path: ['confirmPassword'],
});

function RiderSignup() {
  const navigate = useNavigate();
  const [showPasswords, setShowPasswords] = useState(false);
  const [message, setMessage] = useState(null);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signupSchema),
  });

  async function handleSignup(data) {
    try {
      const result = await signupRider(data);
      setMessage({ type: 'success', text: result.data.message });
    } catch (error) {
      setMessage({
        type: 'danger',
        text: error.response?.data?.message || 'Unable to create rider account.',
      });
    }
  }

  return (
    <div className="admin-card auth-card mx-auto mb-4">
      <button type="button" className="btn btn-outline-secondary btn-sm auth-back-button" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <h3 className="mb-4 text-center">Rider: Sign Up</h3>
      <form noValidate onSubmit={handleSubmit(handleSignup)}>
        <div className="mb-3">
          <label htmlFor="riderSignupName" className="form-label">Full Name</label>
          <input type="text" className="form-control" id="riderSignupName" {...register('name')} />
          {errors.name && <div className="text-danger">{errors.name.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="riderSignupEmail" className="form-label">Email</label>
          <input type="email" className="form-control" id="riderSignupEmail" {...register('email')} />
          {errors.email && <div className="text-danger">{errors.email.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="riderSignupPassword" className="form-label">Password</label>
          <input type={showPasswords ? 'text' : 'password'} className="form-control" id="riderSignupPassword" {...register('password')} />
          {errors.password && <div className="text-danger">{errors.password.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="riderSignupConfirm" className="form-label">Confirm Password</label>
          <input type={showPasswords ? 'text' : 'password'} className="form-control" id="riderSignupConfirm" {...register('confirmPassword')} />
          {errors.confirmPassword && <div className="text-danger">{errors.confirmPassword.message}</div>}
        </div>
        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" id="riderSignupShowPasswords" checked={showPasswords} onChange={(event) => setShowPasswords(event.target.checked)} />
          <label className="form-check-label" htmlFor="riderSignupShowPasswords">Show passwords</label>
        </div>
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        <button type="submit" className="btn btn-coffee w-100">Create Account</button>
        <p className="text-center mt-3 mb-0">
          Already have an account? <Link to="/rider/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}

export default RiderSignup;
