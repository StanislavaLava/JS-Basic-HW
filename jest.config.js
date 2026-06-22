export default {
  testEnvironment: 'jsdom',
  clearMocks: true,

  testMatch: ['**/src/**/*.test.js', '**/src/sanity.test.js'],

  // Настройки покрытия  :
  collectCoverage: true,
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['src/**/*.js', '!src/**/*.test.js', '!src/sanity.test.js'],
  coverageReporters: ['text', 'lcov'],
};
