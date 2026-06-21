import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../../assets/styles/editproduct.css';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const API = import.meta.env.VITE_BACKEND_URL;

  const [form, setForm] = useState({
    category: '',
    client: '',
    area: '',
    location: ''
  });

  const [mainImage, setMainImage] = useState(null);
  const [previewMainImage, setPreviewMainImage] = useState('');
  const [galleryImages, setGalleryImages] = useState([]);
  const [newGalleryFiles, setNewGalleryFiles] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${API}/admin/products/${id}`);
        const data = res.data;
        setForm({
          category: data.category,
          client: data.client,
          area: data.area,
          location: data.location,
        });
        setPreviewMainImage(`${API}${data.main_image}`);
        setGalleryImages(data.gallery_images || []);
      } catch (error) {
        console.error('Fetch failed', error);
        alert('Failed to fetch product');
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleMainImageChange = (e) => {
    const file = e.target.files[0];
    setMainImage(file);
    if (file) {
      setPreviewMainImage(URL.createObjectURL(file));
    }
  };

  const handleNewGalleryChange = (e) => {
    setNewGalleryFiles([...e.target.files]);
  };

  const handleDeleteGalleryImage = async (image_url) => {
    if (!window.confirm('Delete this image?')) return;

    try {
      await axios.delete(`${API}/admin/products/${id}/images`, {
        data: { image_url }
      });
      setGalleryImages(prev => prev.filter(img => img !== image_url));
    } catch (err) {
      console.error('Failed to delete image:', err);
      alert('Image delete failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append('category', form.category);
    formData.append('client', form.client);
    formData.append('area', form.area);
    formData.append('location', form.location);

    if (mainImage) formData.append('main_image', mainImage);
    newGalleryFiles.forEach(file => {
      formData.append('galleryImages', file);
    });

    try {
      await axios.put(`${API}/admin/products/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Product updated!');
      navigate('/admin/allproject');
    } catch (err) {
      console.error('Update failed:', err);
      alert('Failed to update product');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="edit-product-form">
      <h2>Edit Product</h2>
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" required />
      <input name="client" value={form.client} onChange={handleChange} placeholder="Client" required />
      <input name="area" value={form.area} onChange={handleChange} placeholder="Area" required />
      <input name="location" value={form.location} onChange={handleChange} placeholder="Location" required />

      <div className="image-section">
        <label>Main Image:</label>
        {previewMainImage && (
          <div className="image-preview">
            <img src={previewMainImage} alt="Preview" />
          </div>
        )}
        <input type="file" accept="image/*" onChange={handleMainImageChange} />
      </div>

      <div className="gallery-section">
        <label>Gallery Images:</label>
        <div className="gallery-preview">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="img-box">
              <img src={`${API}${img}`} alt={`gallery-${idx}`} />
              <button type="button" onClick={() => handleDeleteGalleryImage(img)}>❌</button>
            </div>
          ))}
        </div>

        <label>Upload New Gallery Images:</label>
        <input type="file" multiple accept="image/*" onChange={handleNewGalleryChange} />
      </div>

      <button type="submit">Update Images</button>
    </form>
  );
};

export default EditProduct;
