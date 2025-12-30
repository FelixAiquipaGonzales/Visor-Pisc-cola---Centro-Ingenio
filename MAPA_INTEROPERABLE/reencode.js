const fs = require('fs');

// Read the decoded HTML
const htmlContent = fs.readFileSync('H:/proyecto web_final/original/geoservicios/MAPA_INTEROPERABLE/index_decoded.html', 'utf-8');

// Encode using escape
const encoded = escape(htmlContent);

// Create the final HTML with the encoded content
const finalHtml = `<script>
<!-- code by https://www.html-code-generator.com -->
document.write(unescape('${encoded}'));
</script>

`;

// Write to index.html
fs.writeFileSync('H:/proyecto web_final/original/geoservicios/MAPA_INTEROPERABLE/index.html', finalHtml);

console.log('✅ Re-encoded successfully');
console.log(`📄 Encoded HTML length: ${encoded.length} characters`);
