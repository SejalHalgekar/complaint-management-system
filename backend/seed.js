const mongoose = require('mongoose');
const Complaint = require('./models/Complaint');

const MONGO_URI = 'mongodb+srv://complaintUser:123@cluster0.0ctjgro.mongodb.net/complaintDB?retryWrites=true&w=majority';

async function seed() {
  try{
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB for seeding');
    const count = await Complaint.countDocuments();
    if(count > 0){
      console.log('Complaints collection is not empty — skipping seed. Current count:', count);
      return process.exit(0);
    }

    const samples = [
      { employeeId: 'E1001', category: 'IT', description: 'Unable to access VPN from home.' },
      { employeeId: 'E1002', category: 'HR', description: 'Request for leave balance correction.' },
      { employeeId: 'E1003', category: 'Infrastructure', description: 'Air conditioning not working on 3rd floor.' }
    ];

    const inserted = await Complaint.insertMany(samples.map(s=>({ ...s })));
    console.log('Seeded complaints:', inserted.map(i=>i.complaintId));
    process.exit(0);
  }catch(err){
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
