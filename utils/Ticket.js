const PDFDocument = require("pdfkit");
const QRCode = require("qrcode");

/**
 * Generate a PDF buffer containing the ticket and QR code
 * @param {Object} options
 * @param {string} options.name - Customer name
 * @param {string} options.email - Customer email
 * @param {string} options.orderId - Razorpay order ID
 * @param {string} options.paymentId - Razorpay payment ID
 * @returns {Promise<Buffer>}
 */
async function generateTicketPDF({ name, email, orderId, paymentId }) {
  // Generate QR code as Data URL
  const qrDataURL = await QRCode.toDataURL(`Order ID: ${orderId}\nPayment ID: ${paymentId}`);

  // Create PDF
  const doc = new PDFDocument({
    size: "A4",
    margin: 50
  });

  // Collect the PDF in a buffer
  const buffers = [];
  doc.on("data", buffers.push.bind(buffers));
  
  return new Promise((resolve, reject) => {
    doc.on("end", () => {
      const pdfData = Buffer.concat(buffers);
      resolve(pdfData);
    });

    // PDF Content
    doc
      .fontSize(22)
      .text("🎟️ Your Event Ticket", { align: "center" })
      .moveDown();

    doc
      .fontSize(14)
      .text(`Name: ${name}`)
      .text(`Email: ${email}`)
      .text(`Order ID: ${orderId}`)
      .text(`Payment ID: ${paymentId}`)
      .moveDown();

    doc
      .text("Please present this ticket at the entrance.", { align: "left" })
      .moveDown();

    // Embed QR code image
    doc.image(qrDataURL, {
      fit: [200, 200],
      align: "center",
      valign: "center"
    });

    // Footer
    doc
      .moveDown()
      .fontSize(10)
      .text("Thank you for your purchase!", { align: "center" });

    doc.end();
  });
}

module.exports = generateTicketPDF;
