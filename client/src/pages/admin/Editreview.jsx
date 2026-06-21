  // src/pages/admin/EditReview.jsx
  import React, { useEffect, useState } from 'react';
  import { useParams, useNavigate } from 'react-router-dom';
  import axios from 'axios';

  const EditReview = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const API = import.meta.env.VITE_BACKEND_URL;

    const [form, setForm] = useState({
      name: '',
      review: '',
      rating: 5,
    });

    useEffect(() => {
      axios.get(`${API}/admin/reviews/${id}`)
        .then(res => setForm(res.data))
        .catch(() => alert('Failed to load review'));
    }, [id]);

    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.put(`${API}/admin/edit-review/${id}`, form);
        alert('Review updated!');
        navigate('/admin/get-reviews');
      } catch (err) {
        alert('Update failed');
      }
    };

    return (
      <form onSubmit={handleSubmit} className="review-form">
        <h2>Edit Review</h2>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <textarea
          name="review"
          value={form.review}
          onChange={handleChange}
          placeholder="Review"
          required
        />
        <input
          type="number"
          name="rating"
          value={form.rating}
          onChange={handleChange}
          min="1"
          max="5"
          required
        />
        <button style={{backgroundColor:'green', color:'white'}} type="submit">Update</button>
      </form>
    );
  };

  export default EditReview;
