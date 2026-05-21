#!/usr/bin/env node

require('dotenv').config();
const axios = require('axios');
const Logger = require('../src/utils/logger');

/**
 * AI Test Generation Script
 * Uses Claude API to generate test scripts
 */

class AITestGenerator {
  constructor() {
    this.apiKey = process.env.CLAUDE_API_KEY;
    this.apiURL = 'https://api.anthropic.com/v1/messages';

    if (!this.apiKey) {
      Logger.error('CLAUDE_API_KEY not set in .env file');
      process.exit(1);
    }
  }

  /**
   * Generate test from natural language description
   */
  async generateTest(testDescription) {
    Logger.section('AI Test Generation');
    Logger.info(`Generating test for: ${testDescription}`);

    const prompt = `
You are a QA automation expert. Generate a Playwright JavaScript test based on this requirement:

Requirement: ${testDescription}

Guidelines:
1. Use Page Object Model (POM) pattern
2. Create test in describe/it format
3. Use Playwright assertions
4. Include proper logging with Logger
5. Add step-by-step descriptions
6. Make selectors resilient (use multiple fallbacks)
7. Include error handling

Generate the complete test code:
`;

    try {
      const response = await axios.post(
        this.apiURL,
        {
          model: 'claude-opus-4-20250514',
          max_tokens: 2000,
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
        },
        {
          headers: {
            'x-api-key': this.apiKey,
            'anthropic-version': '2023-06-01',
          },
        }
      );

      const generatedCode = response.data.content[0].text;
      Logger.pass('Test generated successfully');
      console.log('\n--- Generated Test Code ---\n');
      console.log(generatedCode);
      console.log('\n--- End Generated Code ---\n');

      return generatedCode;
    } catch (error) {
      Logger.error('Failed to generate test', error);
      throw error;
    }
  }

  /**
   * Suggest test cases based on feature description
   */
  async suggestTestCases(featureDescription) {
    Logger.section('AI Test Case Suggestions');
    Logger.info(`Analyzing feature: ${featureDescription}`);

    const prompt = `
Analyze this feature and suggest comprehensive test cases:

Feature: ${featureDescription}

Provide:
1. Positive test cases (happy path)
2. Negative test cases (error scenarios)
3. Edge cases
4. Security tests
5. Performance tests

Format as a numbered list with descriptions.
`;

    try {
      const response = await axios.post(
        this.apiURL,
        {
          model: 'claude-opus-4-20250514',
          max_tokens: 1500,
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
        },
        {
          headers: {
            'x-api-key': this.apiKey,
            'anthropic-version': '2023-06-01',
          },
        }
      );

      const suggestions = response.data.content[0].text;
      Logger.pass('Test cases suggested');
      console.log('\n--- Suggested Test Cases ---\n');
      console.log(suggestions);
      console.log('\n--- End Suggestions ---\n');

      return suggestions;
    } catch (error) {
      Logger.error('Failed to suggest test cases', error);
      throw error;
    }
  }
}

// CLI Usage
async function main() {
  const generator = new AITestGenerator();

  if (process.argv.length < 3) {
    console.log(`
Usage:
  node scripts/ai-generate-tests.js "test description"
  node scripts/ai-generate-tests.js --suggest "feature description"

Examples:
  node scripts/ai-generate-tests.js "Test login with valid credentials"
  node scripts/ai-generate-tests.js --suggest "User authentication flow"
    `);
    process.exit(1);
  }

  const isSuggest = process.argv[2] === '--suggest';
  const description = isSuggest ? process.argv.slice(3).join(' ') : process.argv.slice(2).join(' ');

  try {
    if (isSuggest) {
      await generator.suggestTestCases(description);
    } else {
      await generator.generateTest(description);
    }
  } catch (error) {
    Logger.error('Script failed', error);
    process.exit(1);
  }
}

main();