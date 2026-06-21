        import React, { useEffect, useState } from 'react';
        import { useNavigate } from 'react-router-dom';
        import axios from 'axios';
        import '../../assets/styles/reviewtable.css';

        const AdminReviews = () => {
        const [reviews, setReviews] = useState([]);
        const API = import.meta.env.VITE_BACKEND_URL;
        const navigate = useNavigate();

        const fetchReviews = async () => {
            try {
            const res = await axios.get(`${API}/admin/get-reviews`);
            setReviews(res.data);
            } catch (err) {
            console.error('Error fetching reviews:', err);
            }
        };

        useEffect(() => {
            fetchReviews();
        }, []);

        const handleDelete = async (id) => {
            if (window.confirm('Are you sure you want to delete this review?')) {
            try {
                await axios.delete(`${API}/admin/delete-review/${id}`);
                fetchReviews();
            } catch (err) {
                alert('Failed to delete review');
            }
            }
        };

        const handleUpdate = (id) => {
            navigate(`/admin/edit-review/${id}`);
        };

        return (
            <div className="admin-review-table">
            <h2>Client Reviews</h2>
            {reviews.length === 0 ? (
                <p>No reviews available.</p>
            ) : (
                <table>
                <thead>
                    <tr>
                    <th>Client</th>
                    <th>Rating</th>
                    <th>Review</th>
                    <th>Date</th>
                    <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reviews.map((r) => (
                    <tr key={r.id}>
                        <td>{r.name}</td>
                        <td>⭐ {r.rating}</td>
                        <td>{r.review}</td>
                        <td>{new Date(r.created_at).toLocaleString()}</td>
                        <td>
                        <button onClick={() => handleUpdate(r.id)} className="edit-btn">✏️</button>
                        <button onClick={() => handleDelete(r.id)} className="delete-btn">🗑️</button>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            )}
            </div>
        );
        };

        export default AdminReviews;
