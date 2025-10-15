import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import * as nodemailer from 'nodemailer';

admin.initializeApp();

// Get Gmail credentials from environment config
const gmailEmail = functions.config().gmail.email;
const gmailPassword = functions.config().gmail.password;

// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: gmailEmail,
    pass: gmailPassword,
  },
});

// Cloud Function to send feedback email when new document is added
export const sendFeedbackEmail = functions.firestore
  .document('feedback/{feedbackId}')
  .onCreate(async (snap) => {
    const feedback = snap.data();

    if (!feedback) {
      console.error('No feedback data found');
      return;
    }

    const mailOptions = {
      from: `"Kwality Optical" <${gmailEmail}>`,
      to: 'pathant018@gmail.com',
      subject: 'New User Feedback Received',
      html: `
        <h2>New Feedback Received</h2>
        <p><b>Name:</b> ${feedback.name}</p>
        <p><b>Email:</b> ${feedback.email}</p>
        <p><b>Rating:</b> ${feedback.rating} / 3</p>
        <p><b>Message:</b></p>
        <p>${feedback.message}</p>
        <hr>
        <p><i>Sent on: ${new Date().toLocaleString()}</i></p>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('✅ Feedback email sent successfully!');
    } catch (error) {
      console.error('❌ Error sending feedback email:', error);
    }
  });
