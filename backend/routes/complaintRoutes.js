const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');

// POST /complaints -> Add new complaint
router.post('/complaints', async (req, res) => {
  try {
    const { employeeId, category, description } = req.body;
    if (!employeeId || !category || !description) {
      return res.status(400).json({ error: 'Please provide employeeId, category and description.' });
    }
    const complaint = new Complaint({ employeeId, category, description });
    await complaint.save();
    console.log('Complaint inserted:', complaint.complaintId);
    res.status(201).json(complaint);
  } catch (err) {
    console.error('Error inserting complaint:', err);
    res.status(500).json({ error: 'Server error while inserting complaint.' });
  }
});

// GET /complaints -> Retrieve all complaints
router.get('/complaints', async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ date: -1 });
    res.json(complaints);
  } catch (err) {
    console.error('Error fetching complaints:', err);
    res.status(500).json({ error: 'Server error while fetching complaints.' });
  }
});

module.exports = router;
