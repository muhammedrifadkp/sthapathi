// // src/components/Addreview.jsx
// import React, { useState } from 'react';
// import '../assets/styles/userreview.css'; // Ensure this file has modal styles

// const AddReviewModal = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [form, setForm] = useState({ name: '', rating: '', review: '' });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Review submitted:', form);
//     setShowModal(false);
//     setForm({ name: '', rating: '', review: '' });
//   };

//   return (
//     <>
//       <button className="open-btn" onClick={() => setShowModal(true)}>
//         Add Review
//       </button>

//       {showModal && (
//         <div className="modal">
//           <form className="modal-content animate" onSubmit={handleSubmit}>
//             <span className="close" onClick={() => setShowModal(false)}>&times;</span>
//             <h2>Add Your Review</h2>

//             <div className="container">
//               <label>Name</label>
//               <input type="text" name="name" value={form.name} onChange={handleChange} required />

//               <label>Rating (1-5)</label>
//               <input type="number" name="rating" min="1" max="5" value={form.rating} onChange={handleChange} required />

//               <label>Review</label>
//               <textarea name="review" rows="4" value={form.review} onChange={handleChange} required></textarea>

//               <button type="submit">Submit</button>
//               <button type="button" className="cancelbtn" onClick={() => setShowModal(false)}>Cancel</button>
//             </div>
//           </form>
//         </div>
//       )}
//     </>
//   );
// };

// export default AddReviewModal;
