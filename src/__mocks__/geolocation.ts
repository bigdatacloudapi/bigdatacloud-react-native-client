module.exports = {
  getCurrentPosition: (success: Function) => {
    success({ coords: { latitude: -33.8688, longitude: 151.2093, accuracy: 15 } });
  },
};
