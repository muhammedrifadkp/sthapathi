const fs = require('fs');
const path = require('path');
const db = require('../config/db');

// ─── Add Product ──────────────────────────────────────────────────────────────
const addProductHandler = async (req, res) => {
  try {
    const { category, area, location, client } = req.body;

    const mainImage = req.files?.mainImage;
    let galleryImages = req.files?.galleryImages;

    if (!category || !area || !location || !client || !mainImage) {
      return res.status(400).json({ message: 'All fields and main image are required.' });
    }

    if (galleryImages && !Array.isArray(galleryImages)) {
      galleryImages = [galleryImages];
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const mainImageName = `${Date.now()}_main_${mainImage.name.replace(/\s+/g, '_')}`;
    const mainImagePath = `/uploads/${mainImageName}`;
    await mainImage.mv(path.join(uploadDir, mainImageName));

    const [result] = await db.execute(
      'INSERT INTO products (category, area, location, client, main_image) VALUES (?, ?, ?, ?, ?)',
      [category, area, location, client, mainImagePath]
    );
    const productId = result.insertId;

    if (galleryImages && galleryImages.length > 0) {
      const saveGalleryImages = galleryImages.map(async (img) => {
        const imgName = `${Date.now()}_${Math.random().toString(36).slice(2)}_${img.name.replace(/\s+/g, '_')}`;
        const imgPath = `/uploads/${imgName}`;
        await img.mv(path.join(uploadDir, imgName));
        await db.execute(
          'INSERT INTO product_images (product_id, image_url) VALUES (?, ?)',
          [productId, imgPath]
        );
      });
      await Promise.all(saveGalleryImages);
    }

    res.status(201).json({ message: '✅ Product added successfully!' });

  } catch (err) {
    console.error('❌ Upload error:', err);
    res.status(500).json({ message: '❌ Server error', error: err.message });
  }
};

// ─── Get All Products (with pagination + caching) ─────────────────────────────
const findAllProductsHandler = async (req, res) => {
  try {
    // ✅ Pagination — default page=1, limit=12
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 12);
    const offset = (page - 1) * limit;

    // ✅ Total count for the client to know if more pages exist
    const [[{ total }]] = await db.execute('SELECT COUNT(*) AS total FROM products');

    // Fetch paginated products
    const [products] = await db.execute(
      'SELECT id, category, area, location, client, main_image, created_at FROM products ORDER BY id DESC LIMIT ? OFFSET ?',
      [limit, offset]
    );

    // Batch-fetch gallery images for this page only
    let galleryMap = {};
    if (products.length > 0) {
      const productIds = products.map(p => p.id);
      const placeholders = productIds.map(() => '?').join(',');
      const [galleryRows] = await db.query(
        `SELECT product_id, image_url FROM product_images WHERE product_id IN (${placeholders})`,
        productIds
      );
      galleryMap = galleryRows.reduce((acc, img) => {
        if (!acc[img.product_id]) acc[img.product_id] = [];
        acc[img.product_id].push(img.image_url);
        return acc;
      }, {});
    }

    const formatted = products.map(p => ({
      ...p,
      gallery_images: galleryMap[p.id] || []
    }));

    // ✅ Cache-Control: 5 minutes in browser, 10 min in CDN/proxy
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=600');
    res.setHeader('Vary', 'Accept-Encoding');

    res.status(200).json({
      data: formatted,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: offset + limit < total
      }
    });
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ─── Get by Category ──────────────────────────────────────────────────────────
const findByCategoryHandler = async (req, res) => {
  try {
    const category = req.params.category;
    const [products] = await db.execute(
      'SELECT id, category, area, location, client, main_image FROM products WHERE category = ? ORDER BY id DESC',
      [category]
    );
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ─── Delete Product ───────────────────────────────────────────────────────────
const deleteProductHandler = async (req, res) => {
  const { id } = req.params;
  try {
    // Delete physical files first
    const [images] = await db.execute(
      'SELECT main_image FROM products WHERE id = ?', [id]
    );
    const [galleryImages] = await db.execute(
      'SELECT image_url FROM product_images WHERE product_id = ?', [id]
    );

    const uploadsBase = path.join(process.cwd(), 'public');
    [images[0]?.main_image, ...galleryImages.map(g => g.image_url)]
      .filter(Boolean)
      .forEach(imgPath => {
        const full = path.join(uploadsBase, imgPath);
        if (fs.existsSync(full)) fs.unlinkSync(full);
      });

    const [result] = await db.execute('DELETE FROM products WHERE id = ?', [id]);
    if (result.affectedRows > 0) {
      res.json({ message: 'Product deleted' });
    } else {
      res.status(404).json({ error: 'Product not found' });
    }
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: 'Failed to delete product' });
  }
};

// ─── Update Product ───────────────────────────────────────────────────────────
const updateProductHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const { category, client, area, location } = req.body;

    await db.execute(
      'UPDATE products SET category = ?, client = ?, area = ?, location = ? WHERE id = ?',
      [category, client, area, location, id]
    );

    res.status(200).json({ message: 'Product updated successfully' });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// ─── Get Product by ID ────────────────────────────────────────────────────────
const getProductByIdHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const [gallery] = await db.execute(
      'SELECT image_url FROM product_images WHERE product_id = ?', [id]
    );

    res.setHeader('Cache-Control', 'public, max-age=300');
    res.status(200).json({
      ...rows[0],
      gallery_images: gallery.map(g => g.image_url)
    });
  } catch (err) {
    console.error('Fetch product by ID error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  addProductHandler,
  findAllProductsHandler,
  findByCategoryHandler,
  deleteProductHandler,
  updateProductHandler,
  getProductByIdHandler
};
