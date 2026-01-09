const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  complaintId: { type: String, unique: true, default: () => 'CMP' + Date.now() },
  employeeId: { type: String, required: true },
  category: { type: String, enum: ['IT', 'HR', 'Infrastructure', 'Other'], required: true },
  description: { type: String, required: true },
  date: { type: Date, default: Date.now },
  status: { type: String, default: 'Pending' },
});

module.exports = mongoose.model('Complaint', complaintSchema);
