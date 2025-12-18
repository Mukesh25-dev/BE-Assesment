const express = require('express');
const userController = require('../controllers/userController');


const userRouter = express.Router();


userRouter.post('/rooms', userController.createRoom);

userRouter.get('/rooms', userController.listRoom);


userRouter.post('/bookings', userController.createBooking);

userRouter.get('/bookings', userController.listBooking)

userRouter.delete('/bookings/:id/cancel', userController.cancelBooking)

userRouter.get(
  "/reports/utilization",
  userController.roomUtilizationReport
);






module.exports = userRouter;