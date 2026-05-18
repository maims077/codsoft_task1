const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { protect } = require('./auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Apply for job
router.post('/', protect, upload.single('resume'), async (req, res) => {
  try {
    if (req.user.role !== 'candidate') return res.status(403).json({ message: 'Candidates only' });
    const exists = await Application.findOne({ job: req.body.jobId, candidate: req.user._id });
    if (exists) return res.status(400).json({ message: 'Already applied' });

    const application = await Application.create({
      job: req.body.jobId,
      candidate: req.user._id,
      coverLetter: req.body.coverLetter,
      resumeUrl: req.file ? `/uploads/${req.file.filename}` : null,
    });
    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Candidate's applications
router.get('/my', protect, async (req, res) => {
  try {
    const apps = await Application.find({ candidate: req.user._id })
      .populate('job', 'title company location type').sort('-createdAt');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Applications for a job (employer)
router.get('/job/:jobId', protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job || job.employer.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    const apps = await Application.find({ job: req.params.jobId })
      .populate('candidate', 'name email bio skills').sort('-createdAt');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update application status
router.put('/:id/status', protect, async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;