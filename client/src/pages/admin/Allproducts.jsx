import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../../assets/styles/addproduct.css';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const API = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/admin/allproduct`);
      const data = Array.isArray(res.data) ? res.data : [];
      setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      toast.error('❌ Error fetching products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this product?')) {
      try {
        await axios.delete(`${API}/admin/products/${id}`);
        toast.success('✅ Product deleted');
        fetchProducts();
      } catch (err) {
        console.error('Delete failed:', err);
        toast.error('❌ Failed to delete product');
      }
    }
  };

  const handleEdit = (product) => {
    navigate(`/admin/editproduct/${product.id}`);
  };

  return (
    <div className="product-table">
      <ToastContainer position="top-center" autoClose={3000} />
      
      <h3>All images</h3>
      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Main Image</th>
              <th>Slides</th>
              <th>Client</th>
              <th>Category</th>
              <th>Area</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td data-label="Main Image">
                  <img
                    src={`${API}${p.main_image}`}
                    alt="main"
                    width="60"
                    onError={(e) => (e.target.style.display = 'none')}
                  />
                </td>

                <td data-label="Slides">
                  <div style={{ display: 'flex', gap: '5px', overflowX: 'auto' }}>
                    {(p.gallery_images || []).map((img, idx) => (
                      <img
                        key={idx}
                        src={`${API}${img}`}
                        alt={`slide-${idx}`}
                        width="40"
                        height="40"
                        style={{ objectFit: 'cover', borderRadius: '4px' }}
                        onError={(e) => (e.target.style.display = 'none')}
                      />
                    ))}
                  </div>
                </td>

                <td data-label="Client">{p.client}</td>
                <td data-label="Category">{p.category}</td>
                <td data-label="Area">{p.area}</td>
                <td data-label="Location">{p.location}</td>
                <td data-label="Actions">
                  <button className="edit" onClick={() => handleEdit(p)}>✏️ Edit</button>
                  <button className="delete" onClick={() => handleDelete(p.id)}>🗑️ Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>  
  );
};

export default AllProducts;
