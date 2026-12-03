// Product list lane wali API aur React state helpers import hain.
import { useEffect, useState } from 'react';
import { getProduct } from '../../services/api';

// Admin ko menu ke tamam products table mein dikhata hai.
function AdminViewProducts() {
  // Products aur load error ko screen ke liye store karta hai.
  const [products, setProducts] = useState([]);
  const [loadError, setLoadError] = useState('');

  // Component load hone par backend se product list mangwata hai.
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

  // Loading error ya product table ko condition ke mutabiq render karta hai.
  return (
    <div className="admin-card mx-auto mb-4">
      <h3 className="mb-4">Admin: View Products</h3>
      {loadError ? (
        <div className="text-danger">{loadError}</div>
      ) : products.length === 0 ? (
        <p className="mb-0">No products found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Category</th>
                <th scope="col">Price (Rs.)</th>
                <th scope="col">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.productId}>
                  <td>{product.productName}</td>
                  <td>{product.productCategory}</td>
                  <td>{product.productPrice}</td>
                  <td>{product.productStock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminViewProducts;
