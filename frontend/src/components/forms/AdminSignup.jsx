// Signup form validation, page navigation aur API call ke helpers import hain.
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { signupAdmin } from '../../services/api';

// Signup data check karta hai aur dono password barabar hone chahiye.
const signupSchema = z.object({
  name: z.string().trim().min(1, 'Full name is required.'),
  email: z.email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  confirmPassword: z.string().min(8, 'Confirm your password.'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match.',
  path: ['confirmPassword'],
});

// Naya admin account banane ka signup form.
function AdminSignup() {
  // Login page navigation, password show/hide aur result message ki state.
  const navigate = useNavigate();
  const [showPasswords, setShowPasswords] = useState(false);
  const [message, setMessage] = useState(null);
  // Signup inputs ko form se jor kar Zod validation errors hasil karta hai.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  // Validated details backend ko bhej kar admin account create karta hai.
  async function handleSignup(data) {
    try {
      // Signup request bhejta hai aur server ka message dikhata hai.
      const result = await signupAdmin(data);
      setMessage({ type: 'success', text: result.data.message });
    } catch (error) {
      // Request fail ho to error log karke user ko message dikhata hai.
      console.error('Error creating admin account:', error);
      setMessage({ type: 'danger', text: error.response?.data?.message || 'Unable to create admin account.' });
    }
  }

  // Naam, email, password aur confirm password ke fields render karta hai.
  return (
    <div className="admin-card auth-card mx-auto mb-4">
      <button type="button" className="btn btn-outline-secondary btn-sm auth-back-button" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <h3 className="mb-4 text-center">Admin: Sign Up</h3>
      <form noValidate onSubmit={handleSubmit(handleSignup)}>
        <div className="mb-3">
          <label htmlFor="adminSignupName" className="form-label">Full Name</label>
          <input type="text" className="form-control" id="adminSignupName" {...register('name')} />
          {errors.name && <div className="text-danger">{errors.name.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="adminSignupEmail" className="form-label">Email</label>
          <input type="email" className="form-control" id="adminSignupEmail" {...register('email')} />
          {errors.email && <div className="text-danger">{errors.email.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="adminSignupPassword" className="form-label">Password</label>
          <input type={showPasswords ? 'text' : 'password'} className="form-control" id="adminSignupPassword" minLength="8" {...register('password')} />
          {errors.password && <div className="text-danger">{errors.password.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="adminSignupConfirmPassword" className="form-label">Confirm Password</label>
          <input type={showPasswords ? 'text' : 'password'} className="form-control" id="adminSignupConfirmPassword" minLength="8" {...register('confirmPassword')} />
          {errors.confirmPassword && <div className="text-danger">{errors.confirmPassword.message}</div>}
        </div>
        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" id="adminSignupShowPassword" checked={showPasswords} onChange={(event) => setShowPasswords(event.target.checked)} />
          <label className="form-check-label" htmlFor="adminSignupShowPassword">Show passwords</label>
        </div>
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        <button type="submit" className="btn btn-coffee d-block mx-auto">Create Account</button>
        <p className="text-center mt-3 mb-0">
          Already have an account? <Link to="/admin/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}

export default AdminSignup;