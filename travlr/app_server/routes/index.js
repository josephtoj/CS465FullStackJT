// app_server/routes/index.js
const express = require('express');
const router  = express.Router();

const ctrlMain   = require('../controllers/main');
const travelCtrl = require('../controllers/travel');

// main pages
router.get('/',        ctrlMain.index);
router.get('/about',   ctrlMain.about);
router.get('/contact', ctrlMain.contact);
router.get('/news',    ctrlMain.news);
router.get('/meals',   ctrlMain.meals);
router.get('/rooms',   ctrlMain.rooms);

// travel page (HBS/JSON)
router.get('/travel',  travelCtrl.travelList);

module.exports = router;
