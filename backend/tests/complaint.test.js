const request = require('supertest');
const app = require('../server');
const Complaint = require('../models/Complaint');

describe('Complaints API', () => {
  let createdId = null;

  test('POST /complaints creates a complaint', async () => {
    const payload = { employeeId: 'TEST123', category: 'IT', description: 'Automated test complaint' };
    const res = await request(app).post('/complaints').send(payload).set('Accept', 'application/json');
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('complaintId');
    expect(res.body.employeeId).toBe(payload.employeeId);
    createdId = res.body.complaintId;

    const found = await Complaint.findOne({ complaintId: createdId });
    expect(found).not.toBeNull();
    expect(found.employeeId).toBe(payload.employeeId);
  });

  test('GET /complaints returns an array', async () => {
    const res = await request(app).get('/complaints');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  afterAll(async () => {
    if (createdId) {
      await Complaint.deleteOne({ complaintId: createdId });
      console.log('Deleted test complaint', createdId);
    }
    const mongoose = require('mongoose');
    await mongoose.connection.close();
  });
});
