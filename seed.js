require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');

async function seedStudents() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Student.deleteMany({});
    const students = await Student.insertMany([
      { name: 'Arun Kumar', email: 'arun@example.com', department: 'CSE', year: 2 },
      { name: 'Priya S', email: 'priya@example.com', department: 'IT', year: 3 },
      { name: 'Kavin R', email: 'kavin@example.com', department: 'ECE', year: 1 }
    ]);
    console.log('Sample students added:');
    console.log(students);
  } catch (error) {
    console.error('Seed error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedStudents();
