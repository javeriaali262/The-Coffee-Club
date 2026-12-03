// Zod validation ko React Hook Form ke saath chalane ke liye resolver import hai.
import { zodResolver } from '@hookform/resolvers/zod';
// Password dikhane/chhupane jaisi local state ke liye useState import hai.
import { useState } from 'react';
// Form fields aur submit handle karne ke liye useForm import hai.
import { useForm } from 'react-hook-form';
// Form ke data ki checking ke rules banane ke liye Zod import hai.
import { z } from 'zod';
// Link login page kholta hai, aur useNavigate code se page badalta hai.
import { Link, useNavigate } from 'react-router-dom';
// Customer signup request backend ko bhejne wala function import hai.
import { signupCustomer } from '../../services/api';

// Signup form ke tamam fields ke validation rules yahan define hote hain.
const signupSchema = z.object({
  // Naam ke aagay/peechay ki extra spaces hata kar khali naam rokta hai.
  name: z.string().trim().min(1, 'Full name is required.'),
  // Email ka format check karta hai.
  email: z.email('Enter a valid email address.'),
  // Password khali ho to error deta hai.
  password: z.string().min(1, 'Password is required.'),
  // Confirm password khali ho to error deta hai.
  confirmPassword: z.string().min(1, 'Please confirm your password.'),
// Password aur confirm password ko aapas mein match karta hai.
}).refine((data) => data.password === data.confirmPassword, {
  // Dono passwords match na hon to yeh error dikhata hai.
  message: 'Passwords do not match.',
  // Error confirm password wale field ke neeche dikhaya jayega.
  path: ['confirmPassword'],
});

// CustomerSignup component signup page ka form banata hai.
function CustomerSignup() {
  // Page ko pichlay route par wapas le jane wala function milta hai.
  const navigate = useNavigate();
  // Password fields dikh rahe hain ya chhupe, yeh state rakhta hai.
  const [showPasswords, setShowPasswords] = useState(false);
  // Success ya error ka message dikhane ke liye state rakhta hai.
  const [message, setMessage] = useState(null);
  // Form fields, submit handler aur validation errors tayyar karta hai.
  const {
    // Har input ko form ke saath jorne ka function.
    register,
    // Submit se pehle validation chala kar handler call karta hai.
    handleSubmit,
    // Har field ke validation errors yahan se milte hain.
    formState: { errors },
  // Zod schema ko form validation ke taur par use karta hai.
  } = useForm({ resolver: zodResolver(signupSchema) });

  // Form submit hone par account banane ka kaam karta hai.
  async function handleSignup(data) {
    // API request fail ho sakti hai, is liye try/catch use hota hai.
    try {
      // Form ka data backend signup API ko bhej kar jawab ka intezar karta hai.
      const result = await signupCustomer(data);  //yahan se api.js ka function call
      // Backend ka success message page par dikhata hai.
      setMessage({ type: 'success', text: result.data.message });
    // API ya server se error aaye to yeh hissa chalta hai.
    } catch (error) {
      // Error ko developer ke liye console mein record karta hai.
      console.error('Error creating customer account:', error);
      // Server ka error message dikhata hai; na mile to default message dikhata hai.
      setMessage({ type: 'danger', text: error.response?.data?.message || 'Unable to create customer account.' });
    }
  }

  // Neeche signup page ka HTML/JSX layout return hota hai.
  return (
    <div className="admin-card auth-card mx-auto mb-4">
      {/* Main card signup form ko center aur style karta hai. */}
      {/* Is button ko click karne par pichlay page par jata hai. */}
      <button type="button" className="btn btn-outline-secondary btn-sm auth-back-button" onClick={() => navigate(-1)}>
        {/* Button ke andar wapas jane ka arrow aur text hai. */}
        &larr; Back
      </button>
      {/* Signup form ka heading dikhata hai. */}
      <h3 className="mb-4 text-center">Customer: Sign Up</h3>
      {/* Submit par pehle validation hoti hai, phir handleSignup chalta hai. */}
      <form noValidate onSubmit={handleSubmit(handleSignup)}>
        {/* Naam ke input aur uski error ko group karta hai. */}
        <div className="mb-3">
          {/* Naam wale input ka label dikhata hai. */}
          <label htmlFor="customerSignupName" className="form-label">Full Name</label>
          {/* User ka naam leta hai aur form ke saath register karta hai. */}
          <input type="text" className="form-control" id="customerSignupName" placeholder="Enter your full name" {...register('name')} />
          {/* Naam invalid ho to uska error dikhata hai. */}
          {errors.name && <div className="text-danger">{errors.name.message}</div>}
        </div>
        {/* Email ke input aur uski error ko group karta hai. */}
        <div className="mb-3">
          {/* Email wale input ka label dikhata hai. */}
          <label htmlFor="customerSignupEmail" className="form-label">Email</label>
          {/* User ka email leta hai aur form ke saath register karta hai. */}
          <input type="email" className="form-control" id="customerSignupEmail" placeholder="example@gmail.com" {...register('email')} />
          {/* Email invalid ho to uska error dikhata hai. */}
          {errors.email && <div className="text-danger">{errors.email.message}</div>}
        </div>
        {/* Password ke input aur uski error ko group karta hai. */}
        <div className="mb-3">
          {/* Password wale input ka label dikhata hai. */}
          <label htmlFor="customerSignupPassword" className="form-label">Password</label>
          {/* Password leta hai; checkbox ke mutabiq text ya hidden form mein dikhata hai. */}
          <input type={showPasswords ? 'text' : 'password'} className="form-control" id="customerSignupPassword" placeholder="Create a password" {...register('password')} />
          {/* Password invalid ho to uska error dikhata hai. */}
          {errors.password && <div className="text-danger">{errors.password.message}</div>}
        </div>
        {/* Confirm password ke input aur uski error ko group karta hai. */}
        <div className="mb-3">
          {/* Confirm password wale input ka label dikhata hai. */}
          <label htmlFor="customerSignupConfirm" className="form-label">Confirm Password</label>
          {/* Dobara password leta hai aur show/hide setting follow karta hai. */}
          <input type={showPasswords ? 'text' : 'password'} className="form-control" id="customerSignupConfirm" placeholder="Re-enter your password" {...register('confirmPassword')} />
          {/* Confirm password invalid ya match na ho to error dikhata hai. */}
          {errors.confirmPassword && <div className="text-danger">{errors.confirmPassword.message}</div>}
        </div>
        {/* Password dikhane ke checkbox ko group karta hai. */}
        <div className="form-check mb-3">
          {/* Checkbox checked ho to dono password fields dikhte hain. */}
          <input className="form-check-input" type="checkbox" id="customerSignupShowPassword" checked={showPasswords} onChange={(event) => setShowPasswords(event.target.checked)} />
          {/* Checkbox ke saath dikhne wala label hai. */}
          <label className="form-check-label" htmlFor="customerSignupShowPassword">Show passwords</label>
        </div>
        {/* Signup ka success ya error message ho to usay dikhata hai. */}
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        {/* Form submit karne ke liye signup button dikhata hai. */}
        <button type="submit" className="btn btn-coffee d-block mx-auto">Sign Up</button>
        {/* Pehle se account rakhne walay user ke liye login link rakhta hai. */}
        <p className="text-center mt-3 mb-0">
          {/* Link click karne par customer login page khulta hai. */}
          Already have an account? <Link to="/customer/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}

// Is component ko doosri files mein import karne deta hai.
export default CustomerSignup;