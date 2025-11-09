const express = require("express");
const router = express.Router();

// Controllers
const { getProfile, secureAccess, addDevice, biometricLogin } = require("../controllers/userController");

router.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to Auth System</h1>
    <p>API server is running. Use Postman or frontend to test endpoints.</p>
  `);
});

// Middleware
const protect = require("../middleware/authMiddleware");
const mfaProtect = require("../middleware/mfaMiddleware");
const checkIP = require("../services/geoRestrictionService");

// GET: profile
router.get("/me", protect, mfaProtect, getProfile);


// GET: secure route
router.get("/secure", protect, mfaProtect, checkIP, secureAccess);

// POST: add device
router.post("/device", protect, addDevice);

// POST: biometric login
router.post("/biometric", protect, biometricLogin);

module.exports = router;
