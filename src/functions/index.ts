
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

// Cloud Function to send feedback emails when a new document is added
export const sendFeedbackEmail = functions.firestore
  .document('feedback/{feedbackId}')
  .onCreate(async (snap) => {
    const feedback = snap.data();

    if (!feedback || !feedback.email) {
      console.error('Feedback data or user email is missing.');
      return;
    }

    // --- Email to Admin ---
    const adminMailOptions = {
      from: `"Kwality Optical" <${gmailEmail}>`,
      to: 'pathant018@gmail.com', // Your admin email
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

    // --- Email to User ---
    const userMailOptions = {
      from: `"Kwality Optical" <${gmailEmail}>`,
      to: feedback.email, // The user's email address
      subject: 'We Have Received Your Feedback!',
      html: `
        <h2>Thank You For Your Feedback, ${feedback.name}!</h2>
        <p>We appreciate you taking the time to share your thoughts with us. Your input helps us improve our services.</p>
        <p>Here's a copy of the message you sent:</p>
        <blockquote>
          <p><b>Rating:</b> ${feedback.rating} / 3</p>
          <p><b>Message:</b> ${feedback.message}</p>
        </blockquote>
        <hr>
        <p>Sincerely,</p>
        <p>The Kwality Optical Team</p>
      `,
    };

    try {
      // Send both emails
      const sendAdminEmail = transporter.sendMail(adminMailOptions);
      const sendUserEmail = transporter.sendMail(userMailOptions);

      // Wait for both emails to be sent
      await Promise.all([sendAdminEmail, sendUserEmail]);
      
      console.log('✅ Admin and user feedback emails sent successfully!');
    } catch (error) {
      console.error('❌ Error sending feedback emails:', error);
    }
  });
