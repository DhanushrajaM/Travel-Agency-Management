const express = require('express');
const { userRegister, loginUsers, getAllUsers, getUserById, updateUser, deleteUser ,logout} = require('../controllers/users');
const { authenticateStaff } = require('../middelware/staffAuthMiddeleware');
const { authorize } = require('../middelware/roleMiddeleware');
const router=express.Router();

router.post('/register',authenticateStaff,authorize('admin'),userRegister);
router.post('/login',authenticateStaff,loginUsers);
router.post('/logout',logout)
router.get('/',authenticateStaff,authorize('admin'),getAllUsers);
router.get('/:id',authenticateStaff,getUserById);
router.put('/:id',authenticateStaff,updateUser);
router.delete('/:id',authenticateStaff,authorize('admin'),deleteUser);

module.exports=router;