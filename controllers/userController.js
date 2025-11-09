// عرض بيانات المستخدم
const getProfile = async (req, res) => {
  try {
    return res.json(req.user);
  } catch (error) {
    console.error("Error in getProfile:", error.message);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// مسار محمي بالكامل (MFA + IP)
const secureAccess = async (req, res) => {
  try {
    return res.json({ message: "Access granted from allowed IP and MFA verified" });
  } catch (error) {
    console.error("Error in secureAccess:", error.message);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// إضافة جهاز موثوق
const addDevice = async (req, res) => {
  try {
    const { deviceId } = req.body;

    if (!deviceId) {
      return res.status(400).json({ message: "deviceId is required" });
    }

    req.user.devices = req.user.devices || [];
    
    // تجنب التكرار
    if (!req.user.devices.includes(deviceId)) {
      req.user.devices.push(deviceId);
      await req.user.save();
    }

    return res.json({ message: "Device added successfully" });
  } catch (error) {
    console.error("Error in addDevice:", error.message);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// المصادقة البيومترية (تجريبية)
const biometricLogin = async (req, res) => {
  try {
    // Placeholder — يمكنك دمج FaceID/Fingerprint لاحقاً
    return res.json({ verified: true, message: "Biometric access granted" });
  } catch (error) {
    console.error("Error in biometricLogin:", error.message);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getProfile,
  secureAccess,
  addDevice,
  biometricLogin
};
