const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const complaintRoutes = require('./routes/complaintRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// IMPORTANT: Use the exact connection string provided by the user
const MONGO_URI = 'mongodb+srv://complaintuser:123@cluster0.0ctjgro.mongodb.net/complaintDB?retryWrites=true&w=majority&authSource=admin';

const mongooseOptions = { useNewUrlParser: true, useUnifiedTopology: true };

// Connect using async/await once. Log success or full error. Do not crash the server.
(async function connectDB(){
  try {
    await mongoose.connect(MONGO_URI, mongooseOptions);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    // Keep server running; routes remain available. Do not exit process.
  }
})();

mongoose.connection.on('error', err => console.error('MongoDB runtime error:', err));

// API routes
app.use('/', complaintRoutes);

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../frontend/index.html')));

const PORT = process.env.PORT || 3000;

// Export app for testing; start server only when run directly
if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
