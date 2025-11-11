// app_server/controllers/main.js
const index = (req, res) => res.render('index', { title: 'Travlr Getaways - Home' });
const about = (req, res) => res.render('about', { title: 'About' });
const contact = (req, res) => res.render('contact', { title: 'Contact' });
const news = (req, res) => res.render('news', { title: 'News' });
const meals = (req, res) => res.render('meals', { title: 'Meals' });
const rooms = (req, res) => res.render('rooms', { title: 'Rooms' });

module.exports = { index, about, contact, news, meals, rooms };
