export const Accuracy = { High: 4, Balanced: 3, Low: 2, Lowest: 1 };
export const requestForegroundPermissionsAsync = async () => ({ status: 'granted' });
export const getCurrentPositionAsync = async () => ({
  coords: { latitude: -33.8688, longitude: 151.2093, accuracy: 15 },
});
