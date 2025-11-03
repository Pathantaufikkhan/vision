// This is a one-time use script to make a user an admin.
// To run it:
// 1. Make sure you have your Firebase Admin SDK credentials set up.
//    - Go to your Firebase project settings > Service accounts.
//    - Click "Generate new private key" and download the JSON file.
//    - Create a file named `.env` inside the `functions` folder.
//    - Add this line to the `.env` file:
//      GOOGLE_APPLICATION_CREDENTIALS="/path/to/your/service-account-file.json"
//    - IMPORTANT: Replace `/path/to/your/service-account-file.json` with the actual path to the file you downloaded.
//
// 2. Install dependencies by running `npm install` inside the `functions` folder.
//
// 3. Run the script from the `functions` folder using: `npm run set-admin`

const admin = require('firebase-admin');

// !!! IMPORTANT !!!
// Change this to the email address of the user you want to make an admin.
const ADMIN_EMAIL = 'tpathan404@gmail.com';

// Initialize Firebase Admin SDK
// The SDK will automatically use the credentials from the .env file.
admin.initializeApp();

async function setAdminClaim() {
  try {
    const user = await admin.auth().getUserByEmail(ADMIN_EMAIL);
    if (user.customClaims && user.customClaims.admin === true) {
      console.log(`✅ Success: ${ADMIN_EMAIL} is already an admin.`);
      return;
    }

    await admin.auth().setCustomUserClaims(user.uid, { admin: true });
    console.log(`✅ Success! ${ADMIN_EMAIL} has been made an admin.`);
    console.log('You can now log in to the app to access admin pages.');

  } catch (error) {
    console.error('❌ Error setting custom claim:', error.message);
    if (error.code === 'auth/user-not-found') {
      console.log(`Hint: Make sure the user "${ADMIN_EMAIL}" has already signed up in the application.`);
    }
  }
}

setAdminClaim().then(() => process.exit(0));
