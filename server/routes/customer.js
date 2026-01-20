const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customer");
const { authenticate } = require("../middelware/authMiddleware");

router.post("/register", customerController.createCustomer);
router.post("/login", customerController.loginCustomer);
router.post("/logout",authenticate,customerController.logout);
router.get("/",authenticate, customerController.getAllCustomers);
router.get("/:id", customerController.getCustomerById);
router.put("/:id",authenticate, customerController.updateCustomer);
router.delete("/:id",authenticate, customerController.deleteCustomer);

module.exports = router;
