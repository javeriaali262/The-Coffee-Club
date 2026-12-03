// Form validation, page navigation aur rider login API ke helpers import hain.
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { loginRider } from '../../services/api';

// Rider login ke liye valid email aur password required hain.
const loginSchema = z.object({
  email: z.email('Enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

// Rider ko login karwata aur kamyabi par pickup page kholta hai.
function RiderLogin() {
  // Navigation, password visibility aur feedback message ka UI state.
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState(null);
  // Form fields ko validation rules ke saath register karta hai.
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  });

  // Credentials verify karke rider token aur role save karta hai.
  async function handleLogin(data) {
    try {
      // Email/password backend ko bhej kar rider login karta hai.
      const result = await loginRider(data);
      // Token aur role browser mein rakh kar protected pages access deta hai.
      localStorage.setItem('token', result.data.token);
      localStorage.setItem('role', result.data.role);
      // Login ke baad rider pickup orders page par jata hai.
      navigate('/rider/pickup-order');
    } catch (error) {
      // Login fail ho to form par backend ya default error dikhata hai.
      setMessage({
        type: 'danger',
        text: error.response?.data?.message || 'Unable to log in.',
      });
    }
  }

  // Email/password form aur password show/hide checkbox dikhata hai.
  return (
    <div className="admin-card auth-card mx-auto mb-4">
      <button type="button" className="btn btn-outline-secondary btn-sm auth-back-button" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <h3 className="mb-4 text-center">Rider: Login</h3>
      <form noValidate onSubmit={handleSubmit(handleLogin)}>
        <div className="mb-3">
          <label htmlFor="riderLoginEmail" className="form-label">Email</label>
          <input type="email" className="form-control" id="riderLoginEmail" placeholder="rider@coffeeclub.com" {...register('email')} />
          {errors.email && <div className="text-danger">{errors.email.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="riderLoginPassword" className="form-label">Password</label>
          <input type={showPassword ? 'text' : 'password'} className="form-control" id="riderLoginPassword" placeholder="Enter your password" {...register('password')} />
          {errors.password && <div className="text-danger">{errors.password.message}</div>}
        </div>
        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" id="riderLoginShowPassword" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />
          <label className="form-check-label" htmlFor="riderLoginShowPassword">Show password</label>
        </div>
        {message && <div className="text-danger mb-3" role="alert">{message.text}</div>}
        <button type="submit" className="btn btn-coffee w-100">Login</button>
        <p className="text-center mt-3 mb-0">
          Need a rider account? <Link to="/rider/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}

export default RiderLogin;
