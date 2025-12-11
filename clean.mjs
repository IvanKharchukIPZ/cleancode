import fs from 'fs/promises';
import path from 'path';

const DATA_FILE_NAME = 'data.txt';
const DEFAULT_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

async function loadData(fileName) {
  try {
    const fileContent = await fs.readFile(fileName, 'utf8');
    return fileContent
      .split(',')
      .map((x) => parseInt(x.trim(), 10))
      .filter((n) => !isNaN(n));
  } catch (error) {
    console.warn(`Warning: Could not read file "${fileName}". Using default data.`);
    return [...DEFAULT_NUMBERS];
  }
}

function processNumbers(...args) {
  const inputs = args.flat();
  
  return inputs
    .map((num) => num * num)
    .filter((val) => val > 2);
}

function calculateSum(numbers) {
  return numbers.reduce((acc, curr) => acc + (curr || 0), 0);
}

function formatUser(user = {}) {
  const { name = 'Anon', age = '??', city = '' } = user;
  return `${name} - age: ${age} - city: ${city}`;
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runAsyncSequence() {
  console.log('Async step 1');
  await delay(10);
  console.log('Async step 2');
  await delay(20);
  console.log('Async step 3');
  await delay(50);
  console.log('Async step 4');
  await delay(100);
  console.log('Async sequence done');
}

async function main() {
  console.log('--- Start processing ---');
  const currentTime = new Date().toISOString();
  console.log(`Current time: ${currentTime}`);
  console.log(`CWD: ${process.cwd()}`);

  const numbers = await loadData(DATA_FILE_NAME);

  const sortedNumbers = [...numbers].sort((a, b) => a - b);

  const processedX = processNumbers(1, 2);
  const processedY = processNumbers(3, 4);
  const processedZ = processNumbers(5, 6);

  const totalSum = calculateSum(numbers);

  const users = [
    { name: 'Ivan', age: 30, city: 'Kyiv' },
    { name: 'Olga', age: 25 },
    { name: 'Stepan', age: 41, city: 'Lviv' },
  ];

  const userSummaries = users.map(formatUser);

  console.table({
    'Total Sum': totalSum,
    'Processed X': processedX.join(', '),
    'Sorted Count': sortedNumbers.length,
  });

  console.log('User Summaries:', userSummaries);

  await runAsyncSequence();

  console.log('--- Done ---');
}

main().catch((err) => {
  console.error('Fatal Error:', err);
  process.exit(1);
});