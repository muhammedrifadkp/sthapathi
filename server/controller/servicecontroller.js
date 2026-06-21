const Service = require('../models/Servicemodel');
const path = require('path');
const fs = require('fs');

const addService = async (req, res) => {
  try {
    const { description, category } = req.body;
    const image = req.files?.image;

    if (!image) return res.status(400).json({ message: 'Image is required' });

    const imageName = `${Date.now()}_${image.name}`;
    const uploadDir = path.join('public', 'uploads');
    const uploadPath = path.join(uploadDir, imageName);

    // Ensure upload directory exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    await image.mv(uploadPath);

    const service = new Service({
      title: path.parse(image.name).name,
      description,
      category,
      image: imageName
    });

    await service.save();
    res.status(201).json({ message: 'Service added successfully' });
  } catch (err) {
    console.error('Add service error:', err);
    res.status(500).json({ message: 'Failed to add service' });
  }
};

const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.status(200).json(services);
  } catch (err) {
    console.error('Get all services error:', err);
    res.status(500).json({ message: 'Failed to fetch services' });
  }
};

module.exports = {
  addService,
  getAllServices
};
