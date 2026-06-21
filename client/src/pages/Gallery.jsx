import React, { useEffect, useState, useRef, useCallback } from 'react';
import axios from 'axios';
import '../assets/styles/gallery.css';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

// Strip trailing slash once — used everywhere below
const API = (import.meta.env.VITE_BACKEND_URL || '').replace(/\/$/, '');
const PAGE_SIZE = 12;

// ─── Build full image URL safely ─────────────────────────────────────────────
const buildImageUrl = (img) => {
  if (!img) return '/placeholder.png';
  if (img.startsWith('http')) return img;
  return `${API}${img.startsWith('/') ? img : '/' + img}`;
};

// ─── Skeleton Card ─────────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="gallery-card skeleton-card" aria-hidden="true">
    <div className="gallery-image skeleton-image">
      <div className="skeleton-shimmer" />
    </div>
    <div className="gallery-info skeleton-info">
      <div className="skeleton-line w-70" />
      <div className="skeleton-line w-50" />
      <div className="skeleton-line w-60" />
    </div>
  </div>
);

// ─── Lazy Image with blur-up effect ──────────────────────────────────────────
const LazyImage = ({ src, alt, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    // IntersectionObserver — only load image when it enters viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' } // start loading 200px before visible
    );
    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef} className={`lazy-img-wrapper ${loaded ? 'loaded' : ''}`}>
      {inView && (
        <img
          src={src}
          alt={alt}
          onClick={onClick}
          onLoad={() => setLoaded(true)}
          onError={(e) => { e.target.src = '/placeholder.png'; setLoaded(true); }}
          loading="lazy"
          decoding="async"
          className={`gallery-img ${loaded ? 'img-visible' : 'img-hidden'}`}
        />
      )}
      {!loaded && <div className="img-placeholder-blur" />}
    </div>
  );
};

// ─── Main Gallery Component ────────────────────────────────────────────────────
const Gallery = () => {
  const [allProducts, setAllProducts]     = useState([]);
  const [loading, setLoading]             = useState(true);
  const [loadingMore, setLoadingMore]     = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImages, setSelectedImages] = useState([]);
  const [modalOpen, setModalOpen]         = useState(false);
  const [page, setPage]                   = useState(1);
  const [hasMore, setHasMore]             = useState(true);
  const [total, setTotal]                 = useState(0);

  // ─── Fetch one page of products ──────────────────────────────────────────
  const fetchPage = useCallback(async (pageNum, append = false) => {
    try {
      // ✅ Session cache — avoid re-fetching same page on revisit within tab
      const cacheKey = `gallery_page_${pageNum}`;
      const cached = sessionStorage.getItem(cacheKey);

      let data, pagination;

      if (cached) {
        ({ data, pagination } = JSON.parse(cached));
      } else {
        const res = await axios.get(`${API}/admin/allproduct`, {
          params: { page: pageNum, limit: PAGE_SIZE },
        });

        // Support both old (array) and new (paginated) response formats
        if (Array.isArray(res.data)) {
          data = res.data;
          pagination = { hasMore: false, total: res.data.length, totalPages: 1 };
        } else {
          data = res.data.data || [];
          pagination = res.data.pagination || { hasMore: false, total: data.length };
        }

        // Cache for this tab session
        sessionStorage.setItem(cacheKey, JSON.stringify({ data, pagination }));
      }

      setAllProducts(prev => append ? [...prev, ...data] : data);
      setHasMore(pagination.hasMore ?? false);
      setTotal(pagination.total ?? data.length);

    } catch (err) {
      console.error('Gallery fetch error:', err.message);
      if (err.response) console.error('Status:', err.response.status);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    setLoading(true);
    fetchPage(1, false);
  }, [fetchPage]);

  // Load more handler
  const handleLoadMore = () => {
    const next = page + 1;
    setPage(next);
    setLoadingMore(true);
    fetchPage(next, true);
  };

  // ─── Category filter ─────────────────────────────────────────────────────
  const categories = ['All', ...Array.from(new Set(allProducts.map(p => p.category || 'Uncategorized')))];

  const filteredItems = activeCategory === 'All'
    ? allProducts
    : allProducts.filter(p => (p.category || 'Uncategorized') === activeCategory);

  // ─── Modal open ──────────────────────────────────────────────────────────
  const handleImageClick = (product) => {
    const images = [product.main_image, ...(product.gallery_images || [])];
    setSelectedImages(images.filter(Boolean).map(buildImageUrl));
    setModalOpen(true);
  };

  // Close modal on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setModalOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // ─── Render ──────────────────────────────────────────────────────────────
  return (
    <section className="gallery">

      {/* Category Filter */}
      <div className="category-filter">
        {loading
          ? ['All', '', '', ''].map((_, i) => (
              <span key={i} className="skeleton-tag" aria-hidden="true" />
            ))
          : categories.map((cat, i) => (
              <span
                key={i}
                className={activeCategory === cat ? 'active' : ''}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </span>
            ))
        }
      </div>

      {/* Results count */}
      {!loading && (
        <p className="gallery-count">
          Showing <strong>{filteredItems.length}</strong> of <strong>{total}</strong> projects
        </p>
      )}

      {/* Grid */}
      <div className="gallery-grid">

        {/* Skeleton cards while loading */}
        {loading && Array.from({ length: PAGE_SIZE }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}

        {/* Actual cards */}
        {!loading && filteredItems.map((item, index) => (
          <div className="gallery-card" key={`${item.id}-${index}`}>
            <div className="gallery-image">
              <LazyImage
                src={buildImageUrl(item.main_image)}
                alt={`${item.category || 'Project'} - ${item.client || ''}`}
                onClick={() => handleImageClick(item)}
              />
            </div>
            <div className="gallery-info">
              <p><strong>Client:</strong> {item.client || 'N/A'}</p>
              <p><strong>Area:</strong> {item.area || 'N/A'}</p>
              <p><strong>Location:</strong> {item.location || 'N/A'}</p>
            </div>
          </div>
        ))}

        {/* Load-more skeleton */}
        {loadingMore && Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={`more-${i}`} />
        ))}
      </div>

      {/* Empty state */}
      {!loading && filteredItems.length === 0 && (
        <div className="gallery-empty">
          <p>No projects found{activeCategory !== 'All' ? ` in "${activeCategory}"` : ''}.</p>
        </div>
      )}

      {/* Load More button */}
      {!loading && hasMore && activeCategory === 'All' && (
        <div className="load-more-wrapper">
          <button
            className="load-more-btn"
            onClick={handleLoadMore}
            disabled={loadingMore}
          >
            {loadingMore ? 'Loading…' : 'Load More Projects'}
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {modalOpen && (
        <div
          className="modal-overlay"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="close-btn"
            onClick={() => setModalOpen(false)}
            aria-label="Close"
          >
            &times;
          </button>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <Carousel
              showThumbs={selectedImages.length > 1}
              infiniteLoop
              autoPlay
              interval={2500}
              transitionTime={400}
              stopOnHover
              showStatus={false}
              emulateTouch
              swipeable
              dynamicHeight={false}
              lazyLoad="progressive"
            >
              {selectedImages.map((img, i) => (
                <div key={i}>
                  <img
                    src={img}
                    alt={`slide-${i + 1}`}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
