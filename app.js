const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');

// Initialize express app
const app = express();

// MongoDB Connection
mongoose.connect('mongodb://localhost/ecommerce', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => {
    console.log("Error connecting to MongoDB: ", err);
    process.exit(1);  // Exit if MongoDB connection fails
  });

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Schema for Customer
const customerSchema = new mongoose.Schema({
  name: String,
  productId: String,
  password: String,
  age: Number,
  mobile: String,
  email: String,
  shipping: String,
  address: String,
  payment: [String],
  category: String,
  receipt: String // Store base64 image
});

const Customer = mongoose.model('Customer', customerSchema);



// Route to handle form submission
app.post('/submit-form', async (req, res) => {
  console.log("Form submission received.");
  
  const { name, productId, password, age, mobile, email, shipping, address, payment, category } = req.body;
 

  // Debugging: Log received form data
  console.log("Received Data: ", { name, productId, password, age, mobile, email, shipping, address, payment, category });
  
  try {
    const newCustomer = new Customer({
      name,
      productId,
      password,
      age,
      mobile,
      email,
      shipping,
      address,
      payment: payment.split(','),
      category,
      receipt
    });
    
    await newCustomer.save();
    console.log('Customer data saved to database.');
    res.send('Form submitted successfully!');
  } catch (error) {
    console.error("Error saving customer data: ", error);
    res.status(500).send('Error saving customer data');
  }
});

// Route to fetch all customer details and display them in a table
app.get('/view-all-users', async (req, res) => {
  console.log("Fetching all users.");
  try {
    const customers = await Customer.find({});
    console.log("Fetched customers: ", customers);

    let htmlTable = `
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Product ID</th>
            <th>Age</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Shipping</th>
            <th>Address</th>
            <th>Payment Methods</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
    `;

    customers.forEach(customer => {
      htmlTable += `
        <tr>
          <td>${customer.name}</td>
          <td>${customer.productId}</td>
          <td>${customer.age}</td>
          <td>${customer.mobile}</td>
          <td>${customer.email}</td>
          <td>${customer.shipping}</td>
          <td>${customer.address}</td>
          <td>${customer.payment.join(', ')}</td>
          <td>${customer.category}</td>
        </tr>
      `;
    });

    htmlTable += '</tbody></table>';
    res.send(htmlTable); // Sends the table to the client
  } catch (error) {
    console.log(error);
    res.status(500).send('Error fetching user details');
  }
});

// Server setup
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
