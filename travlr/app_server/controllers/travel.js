/* GET travel view */
const fs = require('fs');
const path = require('path');

const travelList = (req, res) => {
  // Read JSON once per request (OK for dev/prototyping as in the guide)
  const jsonPath = path.join(__dirname, '../../data/trips.json');
  const trips = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  res.render('travel', {
    title: 'Travel Getaways',
    trips // pass array to the view
  });
};

module.exports = {
  travelList
};
