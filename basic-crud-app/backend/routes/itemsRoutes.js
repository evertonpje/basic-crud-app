const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

router.get('/', itemController.getItems);
router.post('/', itemController.createItem);
router.put('/:idx', itemController.updateItem);
router.delete('/:idx', itemController.deleteItem);

module.exports = router;
