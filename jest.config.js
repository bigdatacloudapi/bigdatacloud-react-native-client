module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.ts'],
  moduleNameMapper: {
    '^expo-location$': '<rootDir>/src/__mocks__/expo-location.ts',
    '^@react-native-community/geolocation$': '<rootDir>/src/__mocks__/geolocation.ts',
  },
};
