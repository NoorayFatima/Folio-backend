const express = require('express');
const router = express.Router(); //initialization of express router
const {protect} = require('../middleware/authMiddleware');

const { createResource, getResources, deleteResource, updateResource } = require('../controllers/resourceController');

router.post('/', protect, createResource);
router.get('/', protect, getResources);
router.delete('/:id', protect, deleteResource);
router.put('/:id', protect, updateResource);

module.exports = router;