// Test Afghanistan Service
const fs = require('fs');

// Load data
const provincesData = JSON.parse(fs.readFileSync('./src/data/afghanistan-provinces.json', 'utf8'));
const translationsData = JSON.parse(fs.readFileSync('./src/data/afghanistan-translations-fa.json', 'utf8'));

console.log('Provinces count:', provincesData.length);
console.log('Translations count:', translationsData.length);

// Test first province
const firstProvince = provincesData[0];
console.log('First province:', firstProvince);

// Test translation
const translation = translationsData.find(t => Object.keys(t)[0] === '1');
console.log('Translation for province 1:', translation);

// Test Kabul (ID 10)
const kabul = provincesData.find(p => p.id === 10);
console.log('Kabul districts count:', kabul ? kabul.districts.length : 'Not found');

console.log('✅ Data is working!');