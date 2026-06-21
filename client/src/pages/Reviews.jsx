import { useEffect, useState } from 'react';
import axios from 'axios';
import '../../assets/styles/reviews.css'; // Make sure this path is correct
// import AddReviewModal from './Addreview';
import '../assets/styles/userreview.css'; // Ensure this file has modal styles


const ShowReviews = () => {
  const [reviews, setReviews] = useState([]);
  const API = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    axios.get(`${API}/admin/get-reviews`)
      .then(res => setReviews(res.data))
      .catch(err => console.error('Error fetching reviews:', err));
  }, []);

  return (
    <>    <div className="review-section">
      <h2 className="review-title">Client Reviews</h2>
      {/* <AddReviewModal/> */}
      <br /><br />
      <div className="review-grid">
        {reviews.map((r, index) => (
          <div className="review-card fade-in-up" key={r.id || index}>
            <div className="review-header">
              <h4 className="review-name">{r.name}</h4>
              <span className="stars">⭐ {r.rating}</span>
            </div>
            <p className="review-text">"{r.review}"</p>
          </div>
        ))}
      </div>
    </div>
    </>

  );
};

export default ShowReviews;
