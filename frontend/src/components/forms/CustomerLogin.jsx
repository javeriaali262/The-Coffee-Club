import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { loginCustomer } from '../../services/api';

// Check the customer email format and require a password.
const loginSchema = z.object({
  email: z.email('Enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

function CustomerLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState(null);
  // Validate registered login fields before allowing the demo submission.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  async function handleLogin(data) {
    try {
      const result = await loginCustomer(data);
      localStorage.setItem("token", result.data.token);
      localStorage.setItem("role", result.data.role);
      setMessage({ type: 'success', text: result.data.message });
      navigate('/customer/reservation');
    } catch (error) {
      console.error('Error logging in customer:', error);
      setMessage({ type: 'danger', text: error.response?.data?.message || 'Unable to log in.' });
    }
  }

  return (
    <div className="admin-card auth-card mx-auto mb-4">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm auth-back-button"
        onClick={() => navigate(-1)}
      >
        &larr; Back
      </button>
      <h3 className="mb-4 text-center">Customer: Login</h3>
      <form noValidate onSubmit={handleSubmit(handleLogin)}>
        <div className="mb-3">
          <label htmlFor="customerLoginEmail" className="form-label">Email</label>
          <input type="email" className="form-control" id="customerLoginEmail" placeholder="example@gmail.com" {...register('email')} />
          {errors.email && <div className="text-danger">{errors.email.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="customerLoginPassword" className="form-label">Password</label>
          <input type={showPassword ? 'text' : 'password'} className="form-control" id="customerLoginPassword" placeholder="Enter your password" {...register('password')} />
          {errors.password && <div className="text-danger">{errors.password.message}</div>}
        </div>
        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" id="customerLoginShowPassword" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />
          <label className="form-check-label" htmlFor="customerLoginShowPassword">Show password</label>
        </div>
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        <button type="submit" className="btn btn-coffee d-block mx-auto">Login</button>
        <p className="text-center mt-3 mb-0">
          Don&apos;t have an account? <Link to="/customer/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}

export default CustomerLogin;