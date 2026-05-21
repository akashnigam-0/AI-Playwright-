const Config = require('../config/config');

class Logger {
  static logLevel = Config.LOG_LEVEL || 'info';

  static error(message, error) {
    console.error(`❌ ERROR: ${message}`, error ? error.message : '');
  }

  static warn(message) {
    console.warn(`⚠️  WARN: ${message}`);
  }

  static info(message) {
    console.log(`ℹ️  INFO: ${message}`);
  }

  static debug(message, data) {
    console.debug(`🐛 DEBUG: ${message}`, data ? JSON.stringify(data, null, 2) : '');
  }

  static pass(message) {
    console.log(`✅ PASS: ${message}`);
  }

  static fail(message) {
    console.log(`❌ FAIL: ${message}`);
  }

  static step(stepNum, description) {
    console.log(`\n📍 STEP ${stepNum}: ${description}`);
  }

  static section(title) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`📌 ${title}`);
    console.log(`${'='.repeat(60)}`);
  }

  static separator() {
    console.log(`${'-'.repeat(60)}`);
  }
}

module.exports = Logger;