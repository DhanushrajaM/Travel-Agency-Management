
const {Customer,User}=require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require('dotenv').config();

//Register customer

exports.createCustomer = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      phone,
      passport_no,
      nationality,
      DOB,
      address,
      food_preference,
      special_assistance
    } = req.body;
    const exists = await Customer.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ message: "Email already registered" });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const customer = await Customer.create({
      full_name,
      email,
      password: hashPassword,
      phone,
      passport_no,
      nationality,
      DOB,
      address,
      food_preference,
      special_assistance
    });
    const token = jwt.sign(
      {
        customer_id: customer.customer_id,
        email: customer.email
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,       
      secure: false,        
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000 
    });

    res.status(201).json({
      message: "Registration successful",
      customer: {
        customer_id: customer.customer_id,
        full_name: customer.full_name,
        email: customer.email,
        phone: customer.phone
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


//login Customer
exports.loginCustomer = async (req, res) => {
  try {
    const { email, password } = req.body;

    const customer = await Customer.findOne({ where: { email } });
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    const match = await bcrypt.compare(password, customer.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { customer_id: customer.customer_id, email: customer.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,     
      secure: false,      
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000
    });

    res.json({ message: "Login successful" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll();
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get Customer by ID
exports.getCustomerById = async (req, res) => {
  try {

    const customer = await Customer.findOne({where:{customer_id:req.params.id}});
     if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Customer
exports.updateCustomer = async (req, res) => {
  try {
     const getUpdated=(req.body);
             if(getUpdated.password){
                 getUpdated.password=await bcrypt.hash(getUpdated.password,10);
             }
    const updated = await Customer.update(req.body, {
      where: { customer_id: req.params.id }
    });
    res.json({ message: "Customer updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete Customer
exports.deleteCustomer = async (req, res) => {
  try {
    const deleted = await Customer.destroy({
      where: { customer_id: req.params.id }
    });

    if (!deleted) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.json({ message: "Customer deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.logout = (req, res) => {
  res.clearCookie("accessToken");
  res.json({ message: "Logged out successfully" });
};
