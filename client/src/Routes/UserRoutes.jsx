import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import UserLayout from '../layout/Userlayout/UserLayout';
import UserCareerList from '../pages/Career';

// ✅ Smooth page-level spinner shown during lazy chunk download
const PageLoader = () => (
  <div style={{
    display: 'flex', justifyContent: 'center',
    alignItems: 'center', minHeight: '60vh', flexDirection: 'column', gap: '16px'
  }}>
    <div style={{
      width: '40px', height: '40px',
      border: '3px solid #eee',
      borderTop: '3px solid #333',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite'
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

// 🔹 Lazy loaded pages
const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Contact = lazy(() => import('../pages/Contact'));
const Gallery = lazy(() => import('../pages/Gallery'));
const ShowReviews = lazy(() => import('../pages/Reviews'));

// 🔹 Service components
const Design = lazy(() => import('../pages/Service')); // default export

const Interior = lazy(() =>
  import('../pages/Service').then(module => ({ default: module.Interior }))
);
const Vasthushasthra = lazy(() =>
  import('../pages/Service').then(module => ({ default: module.Vasthushasthra }))
);
const Waterproofing = lazy(() =>
  import('../pages/Service').then(module => ({ default: module.Waterproofing }))
);
const FloorCoatings = lazy(() =>
  import('../pages/Service').then(module => ({ default: module.FloorCoatings }))
);

function UserRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/reviews" element={<ShowReviews />} />
          <Route path="/design" element={<Design />} />
          <Route path="/interior" element={<Interior />} />
          <Route path="/vasthushasthra" element={<Vasthushasthra />} />
          <Route path="/floorcoating" element={<FloorCoatings />} />
          <Route path="/waterproofing" element={<Waterproofing />} />
          <Route path="/career" element={<UserCareerList />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default UserRoutes;
