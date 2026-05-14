const Message = require('../models/Message');
const nodemailer = require('nodemailer');

exports.submitMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Backend validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Please provide all fields' });
    }

    // Save to database
    const newMessage = await Message.create({
      name,
      email,
      subject,
      message
    });

    // Attempt to send email
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.RECEIVER_EMAIL) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail', // You can change this to another provider if needed
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
          }
        });

        const mailOptions = {
          from: process.env.EMAIL_USER,
          to: process.env.RECEIVER_EMAIL,
          subject: `Portfolio Contact: ${subject}`,
          text: `You have received a new message from your portfolio website.\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
          html: `
            <h3>New Contact Message</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          `
        };

        await transporter.sendMail(mailOptions);
        console.log('Notification email sent successfully');
      } catch (emailError) {
        // We log the error but still return success to the user since the DB save was successful
        console.error('Error sending email notification:', emailError);
      }
    } else {
      console.log('Email configuration missing in .env. Skipping email notification.');
    }

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: newMessage
    });
  } catch (error) {
    console.error('Error submitting message:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
