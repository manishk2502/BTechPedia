const express = require('express');
const multer = require('multer');
const Note = require('../models/Note');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Configure file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/notes';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Upload notes
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const { department, subject, topic, description, author } = req.body;
    const file = req.file;

    const newNote = new Note({
      department,
      subject,
      topic,
      description,
      author,
      filePath: file.path,
      fileName: file.originalname,
      fileType: file.mimetype,
      fileSize: file.size
    });

    await newNote.save();
    res.status(201).json(newNote);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Get all notes
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().sort({ uploadedAt: -1 });
    res.json(notes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Download notes
router.get('/download/:filePath', async (req, res) => {
  try {
    const filePath = req.params.filePath;
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'File not found' });
    }
    res.download(filePath);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;