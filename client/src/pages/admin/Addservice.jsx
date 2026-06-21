import React, { useState } from 'react';
import axios from 'axios';

const AddService = () => {
  const [form, setForm] = useState({ description: '' });
  const [image, setImage] = useState(null);
  const API = import.meta.env.VITE_BACKEND_URL;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('description', form.description);
    if (image) formData.append('image', image);

    try {
      await axios.post(`${API}/admin/add`, formData);
      alert('Service added successfully');
    } catch (err) {
      console.error(err);
      alert('Error adding service');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.heading}>Add Service</h2>
        <textarea
          name="description"
          placeholder="Service Description"
          onChange={handleChange}
          required
          style={styles.textarea}
        />
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          accept="image/*"
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Add Service</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    padding: '20px',
    minHeight: '100vh',
    backgroundColor: '#f9f9f9',
  },
  form: {
    width: '100%',
    maxWidth: '500px',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  heading: {
    textAlign: 'center',
    marginBottom: '10px',
  },
  textarea: {
    resize: 'vertical',
    padding: '10px',
    fontSize: '16px',
    minHeight: '100px',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  input: {
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '10px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default AddService;
  