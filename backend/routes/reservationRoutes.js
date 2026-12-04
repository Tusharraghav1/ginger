const express = require('express');
const router = express.Router();
const {
  createReservation,
  getReservations,
  getReservation,
  updateReservation,
  deleteReservation
} = require('../controllers/reservationController');
const { protect } = require('../middleware/auth');

router
  .route('/')
  .post(createReservation)
  .get(protect, getReservations);

router
  .route('/:id')
  .get(getReservation)
  .put(protect, updateReservation)
  .delete(protect, deleteReservation);

module.exports = router;
