const express =require('express');
const controllers = require('../controllers/travelPackage');
const { authenticateStaff } = require('../middelware/staffAuthMiddeleware');
const { authorize } = require('../middelware/roleMiddeleware');
const router= express.Router();

router.get('/',controllers.getAllPackages)
router.get('/:id',controllers.getSinglePackage);
router.post('/',authenticateStaff,authorize('admin'),controllers.createPackage);
router.put('/:id',authenticateStaff,authorize('admin'),controllers.updatePackage);
router.delete('/:id',authenticateStaff,authorize('admin'),controllers.deletePackage);

module.exports=router;