  import { useState } from 'react';
  import axios from 'axios';
  import '../../assets/styles/reviews.css';

  const AddReview = () => {
    const [name, setName] = useState('');
    const [review, setReview] = useState('');
    const [rating, setRating] = useState(5);
      const API = import.meta.env.VITE_BACKEND_URL;


    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post(`${API}/admin/add-review`, {
          name,
          review,
          rating,
        });
        alert('Review submitted!');
        setName('');
        setReview('');
        setRating(5);
      } catch (err) {
        alert('Error submitting review');
      }
    };

    return (
      <form className="review-form" onSubmit={handleSubmit}>
        <h2>Add Review</h2>
        <input
          className="review-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          required
        />
        <textarea
          className="review-textarea"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Your Review"
          required
        />
        <input
          className="review-input"
          type="number"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          min="1"
          max="5"
          required
        />
        <button className="review-button" type="submit">Submit Review</button>
      </form>
    );
  };

  export default AddReview;
