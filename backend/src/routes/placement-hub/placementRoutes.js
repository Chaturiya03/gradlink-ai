const express = require('express');
const {
  createPlacement,
  getPlacements,
  getPlacementById,
  updatePlacement,
  deletePlacement
} = require('../../controllers/placement-hub/placementController');
const { protect, authorize } = require('../../middleware/authMiddleware');

const router = express.Router();

router
  .route('/')
  .get(protect, getPlacements)
  .post(protect, authorize('admin', 'recruiter'), createPlacement);

router
  .route('/:id')
  .get(protect, getPlacementById)
  .put(protect, authorize('admin', 'recruiter'), updatePlacement)
  .delete(protect, authorize('admin'), deletePlacement);

module.exports = router;
