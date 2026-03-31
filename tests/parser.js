import fs from 'fs';
import path from 'path';

const PARSE_FILE = 'data.csv';

const readCSV = (filePath) => {
  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    return fileContents.split('\n')
      .map((line) => line.trim())
      .filter((line) => line && line.length > 0);
  } catch (error) {
    console.error(`Failed to read file: ${error}`);
    return [];
  }
};

const parseData = () => {
  const filePath = path.join(__dirname, PARSE_FILE);

  const data = readCSV(filePath);

  const headers = data.shift().split(',');
  const parsedData = data.map((line) => {
    const values = line.split(',');
    const obj = {};

    headers.forEach((header, index) => {
      obj[header] = values[index];
    });

    return obj;
  });

  return { headers, parsedData };
};

export default parseData;