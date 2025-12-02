import admin from "firebase-admin";

const path = require("../../firebaseServiceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(path),
});
export default admin;
