const addDevice = async (user, deviceId) => {
  if (!user.devices.includes(deviceId)) {
    user.devices.push(deviceId);
    await user.save();
  }
};

const removeDevice = async (user, deviceId) => {
  user.devices = user.devices.filter(id => id !== deviceId);
  await user.save();
};

module.exports = { addDevice, removeDevice };
