const express = require('express');
const router = express.Router();
const carrosController = require('../controllers/carros.controller');

router.get('/', carrosController.index);
router.get('/create', carrosController.create);
router.post('/', carrosController.store);
router.get('/:id', carrosController.show);

module.exports = router;