import * as fs from 'node:fs';

// Byte Golf: swap every adjacent pair on each line (Unicode/code-point safe)
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const files = fs.readdirSync(inputDir);
if (files.length === 0) {
  process.exit(0);
}
const inputPath = `${inputDir}/${files[0]}`;
const outputPath = `${outputDir}/${files[0].replace('.in', '.out')}`;

// Read input as UTF-8 string and split into lines
const text = fs.readFileSync(inputPath, 'utf8');
const lines = text.split('\n');

const outLines = lines.map((line, idx) => {
  if (idx === lines.length - 1 && line === '') {
    return '';
  }
  // Use Array.from(line) to correctly iterate over Unicode code points
  const chars = Array.from(line);
  for (let i = 0, len = chars.length - 1; i < len; i += 2) {
    const temp = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = temp;
  }
  return chars.join('');
});

fs.writeFileSync(outputPath, outLines.join('\n'));
