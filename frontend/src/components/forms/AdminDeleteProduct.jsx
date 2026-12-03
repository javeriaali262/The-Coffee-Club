// Product list, delete request aur form validation ke helpers import hain.
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { adminDeleteProductAxiosFunction, getProduct } from '../../services/api';

// Delete karne se pehle user se product select karwata hai.
const deleteProductSchema = z.object({
  productId: z.string().min(1, 'Select a product.'),
});

// Admin ko product choose karke delete karne deta hai.
function AdminDeleteProduct() {
  // Product list, load error aur delete result ka UI state.
  const [products, setProducts] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [message, setMessage] = useState(null);

  // Page khulte hi product list backend se load karta hai.
  useEffect(() => {
    async function loadProducts() {
      try {
        const result = await getProduct();
        const returnedProductData = result.data;
        setProducts(returnedProductData);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoadError(error.response?.data?.message || 'Unable to load products. Check that the backend and database are running.');
      }
    }

    loadProducts();
  }, []);

  // Delete action se pehle selected product ki validation karta hai.
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(deleteProductSchema) });

  // Chuna hua product delete karke list se hata deta hai.
  async function handleDeleteProduct(data) {
    try {
      // Selected product ID backend ko bhej kar delete karta hai.
      const result = await adminDeleteProductAxiosFunction(data.productId);
      // Delete hone wale item ko screen ki list se bhi nikalta hai.
      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.productId !== data.productId)
      );
      setMessage({ type: 'success', text: result.data.message });
      reset();
    } catch (error) {
      // Delete fail ho to error log karke message dikhata hai.
      console.error('Error deleting product:', error);
      setMessage({ type: 'danger', text: error.response?.data?.message || 'Unable to delete product.' });
    }
  }

  // Product selection, validation errors aur delete button ka form.
  return (
    <div className="admin-card mx-auto mb-4" style={{ maxWidth: '500px' }}>
      <h3 className="mb-4">Admin: Delete Product</h3>
      <form noValidate onSubmit={handleSubmit(handleDeleteProduct)}>
        <div className="mb-3">
          <label htmlFor="adminDeleteSelect" className="form-label">Select Product</label>
          <select className="form-select" id="adminDeleteSelect" aria-describedby="adminDeleteHelp" {...register('productId')}>
            <option value="">Choose a product...</option>
            {products.map((product) => (
              <option key={product.productId} value={product.productId}>{product.productName}</option>
            ))}
          </select>
          {loadError && <div className="text-danger">{loadError}</div>}
          {errors.productId && <div className="text-danger">{errors.productId.message}</div>}
          <div id="adminDeleteHelp" className="form-text">Choose the product you want to remove from the menu.</div>
        </div>
        {message && <div className={message.type === 'success' ? 'text-success mb-3' : 'text-danger mb-3'} role="alert">{message.text}</div>}
        <div className="delete-warning">⚠️ This action cannot be undone!</div>
        <button type="submit" className="btn btn-danger">Delete Product</button>
      </form>
    </div>
  );
}

export default AdminDeleteProduct;