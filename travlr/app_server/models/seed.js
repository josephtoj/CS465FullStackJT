// Bring in the DB connection and the Trip schema
const mongoose = require('./db');
const Trip = require('./travlr');

// Read seed data from json file
const fs = require('fs');
const path = require('path');

// __dirname = ...\travlr\travlr\app_server\models
// We need to go up two folders to get to the inner travlr directory
// then into data/trips.json
const tripsFile = path.join(__dirname, '..', '..', 'data', 'trips.json');
console.log("Loading trips from:", tripsFile);

const trips = JSON.parse(fs.readFileSync(tripsFile, 'utf8'));

// delete any existing records, then insert seed data
const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(trips);
};

// Close the MongoDB connection and exit
seedDB()
  .then(() => mongoose.connection.close())
  .then(() => process.exit(0));
