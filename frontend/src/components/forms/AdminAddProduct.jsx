// Product add API ko call karne ke liye use hota hai.
import { useState } from 'react';
import { adminAddProductAxiosFunction } from '../../services/api';

// Admin ke liye naya product form banata hai.
function AdminAddProduct() {
  // Success aur error messages screen par dikhane ke liye states.
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Form submit karke product data aur image backend ko bhejta hai.
  async function handleProductSubmit(event) {
    // Browser ka default page refresh rokta hai.
    event.preventDefault();
    // Submit hue form ka reference leta hai.
    const form = event.currentTarget;

    try {
      // Form ke text aur image fields ko API ke liye FormData mein bhejta hai.
      await adminAddProductAxiosFunction(new FormData(form));
      // Kamyabi par fields saaf karke success message dikhata hai.
      form.reset();
      setErrorMessage('');
      setMessage('Product added successfully.');
    } catch (error) {
      // Request fail ho to error log karke user ke liye message tayyar karta hai.
      console.error('Error adding product:', error);
      setMessage('');
      setErrorMessage(
        typeof error.response?.data === 'string'
          ? error.response.data
          : error.response?.data?.message ||
            (error.response
              ? 'Unable to add product.'
              : 'Cannot connect to the backend. Start it with "npm start" from the backend folder.')
      );
    }
  }

  // Product name, price, stock, category aur image ka form dikhata hai.
  return (
    <div className="admin-card mx-auto mb-4" style={{ maxWidth: '500px' }}>
      <h3 className="mb-4">Admin: Add Product</h3>
      <form onSubmit={handleProductSubmit}>
        <div className="mb-3">
          <label htmlFor="adminProductName" className="form-label">Product Name</label>
          <input name="productName" type="text" className="form-control" id="adminProductName" required />
        </div>
        <div className="mb-3">
          <label htmlFor="adminProductPrice" className="form-label">Price (Rs.)</label>
          <input name="productPrice" type="number" min="0.01" step="any" className="form-control" id="adminProductPrice" required />
        </div>
        <div className="mb-3">
          <label htmlFor="adminProductStock" className="form-label">Stock Quantity</label>
          <input name="productStock" type="number" min="0" step="1" className="form-control" id="adminProductStock" required />
        </div>
        <div className="mb-3">
          <label htmlFor="adminProductCategory" className="form-label">Category</label>
          <select name="productCategory" className="form-select" id="adminProductCategory" required defaultValue="">
            <option value="">Choose...</option>
            <option>Pizza</option>
            <option>Seafood</option>
            <option>Chinese</option>
            <option>Italian</option>
            <option>Burgers</option>
            <option>Sandwich</option>
            <option>Desserts</option>
            <option>Ice Cream</option>
            <option>Coffee</option>
            <option>Shakes</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="adminProductImage" className="form-label">Product Image</label>
          <input name="productImage" type="file" accept="image/*" className="form-control" id="adminProductImage" required />
        </div>
        {message && <div className="text-success mb-3">{message}</div>}
        {errorMessage && <div className="text-danger mb-3">{errorMessage}</div>}
        <button type="submit" className="btn btn-coffee">Add Product</button>
      </form>
    </div>
  );
}

export default AdminAddProduct;
