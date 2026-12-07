const Razorpay = require("razorpay");
const crypto = require("crypto");
require("dotenv").config();

const generateTicketPDF = require("../utils/Ticket");
const sendEmail = require("../utils/Emailservice");

// Create Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create order
const createOrder = async (req, res) => {
  const { amount, currency, receipt } = req.body;

  if (!amount || isNaN(amount)) {
    return res.status(400).json({ success: false, message: "Invalid amount" });
  }

  try {
    const options = {
      amount: amount * 100, // Amount in paise
      currency: currency || "INR",
      receipt: receipt || `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    res.json({
      order: {
        id: order.id,
        currency: order.currency,
        amount: order.amount,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error creating order" });
  }
};

// Verify payment
const verifyPayment = async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    console.log("✅ Payment verified successfully.");

    // Generate ticket PDF
    const pdfBuffer = await generateTicketPDF({
      name: "Trial", // Replace with real user data
      email: "manishmr022@gmail.com", // Replace with real user data
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id
    });

    // Send email
    await sendEmail({
      to: "manishmr022@gmail.com",
      subject: "Your Ticket - Order Confirmation",
      text: "Thank you for your purchase! Your ticket is attached.",
      html: "<h2>Your Ticket</h2><p>Please find your ticket attached.</p>",
      attachments: [
        {
          filename: "ticket.pdf",
          content: pdfBuffer
        }
      ]
    });

    return res.json({ status: "success" });
  } else {
    console.log("❌ Payment verification failed.");
    return res.json({ status: "failure" });
  }
};

module.exports = { createOrder, verifyPayment };
