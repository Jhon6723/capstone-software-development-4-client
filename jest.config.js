module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest-setup.js'],
  transform: {
    '^.+\\.svelte$': 'svelte-jester',
    '^.+\\.(js|ts)$': 'babel-jest'
  },
  moduleFileExtensions: ['js', 'ts', 'svelte'],
  testMatch: [
    '**/__tests__/**/*.[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)'
  ],
  collectCoverageFrom: [
    'src/**/*.{js,ts,svelte}',
    '!src/**/*.d.ts',
    '!src/app.html'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['lcov', 'text', 'html']
};