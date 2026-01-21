const express= require('express');
const controllers=require('../controllers/packageBooking');
const { authenticate } = require('../middelware/authMiddleware');
const { authenticateStaff } = require('../middelware/staffAuthMiddeleware');
const { authorize } = require('../middelware/roleMiddeleware');
const router=express.Router();

router.get('/',authenticateStaff,controllers.getAllBooking);
router.get('/:id',authenticateStaff,controllers.getBookingById);
router.delete('/delete',authenticateStaff,controllers.deleteBooking);

router.post('/',authenticate,controllers.bookPackage);
router.get('/mybooking',authenticate,controllers.getMyBooking);
router.put('/:id',authenticate,controllers.updateBooking);
router.delete('/:id',authenticate,controllers.cancelBooking);
module.exports=router;