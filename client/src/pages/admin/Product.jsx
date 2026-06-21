import React, { useState } from 'react';
import axios from 'axios';
import '../../assets/styles/addproduct.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddProduct = () => {
  const API = import.meta.env.VITE_BACKEND_URL;

  const [form, setForm] = useState({
    category: '',
    client: '',
    area: '',
    location: ''
  });

  const [mainImage, setMainImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleMainImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMainImage(file);
    }
  };

  const handleGalleryImagesChange = (e) => {
    setGalleryImages([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mainImage || galleryImages.length < 3) {
      toast.warn('Please add a main image and at least 3 gallery images.');
      return;
    }

    const formData = new FormData();
    formData.append('category', form.category);
    formData.append('client', form.client);
    formData.append('area', form.area);
    formData.append('location', form.location);
    formData.append('mainImage', mainImage);

    galleryImages.forEach((img) => {
      formData.append('galleryImages', img);
    });

    try {
      const res = await axios.post(`${API}/admin/addproduct`, formData);
      toast.success(res.data.message || 'Images uploaded successfully!');
    } catch (err) {
      console.error(err);
      toast.error('❌ Upload failed');
    }
  };

  return (
    <form className="edit-product-form" onSubmit={handleSubmit}>
      <ToastContainer position="top-center" autoClose={3000} />
      
      
      <h2>Add images</h2>

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="client"
        placeholder="Client"
        value={form.client}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="area"
        placeholder="Area"
        value={form.area}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        required
      />

      <div className="image-section">
        <label>Main Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleMainImageChange}
          required
        />
        {mainImage && (
          <div className="image-preview">
            <img src={URL.createObjectURL(mainImage)} alt="Main Preview" />
          </div>
        )}
      </div>

      <div className="gallery-section">
        <label>Gallery Images (min 3)</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleGalleryImagesChange}
          required
        />
        <div className="gallery-preview">
          {galleryImages.map((img, index) => (
            <div className="img-box" key={index}>
              <img src={URL.createObjectURL(img)} alt={`Gallery-${index}`} />
            </div>
          ))}
        </div>
      </div>

      <button type="submit">add images</button>
    </form>
  );
};

export default AddProduct;
