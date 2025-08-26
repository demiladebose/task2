const nodemailer = require("nodemailer");

async function sendEmail() {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "your-email@gmail.com",
      pass: "your-app-password",
    },
  });

  let info = await transporter.sendMail({
    from: "your-email@gmail.com",
    to: "your-email@gmail.com",
    subject: "Hello from Node.js",
    text: "This is a test email sent using Node.js and Nodemailer",
  });

  console.log("Email sent:", info.response);
}

sendEmail().catch(console.error);
