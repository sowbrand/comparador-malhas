const fs = require('fs');

console.log('🔍 INICIANDO DIAGNÓSTICO...');

// 1. Verifica se a pasta APP existe na raiz
if (!fs.existsSync('app')) {
  console.error("❌ ERRO CRÍTICO: A pasta 'app' NÃO está na raiz!");
  console.log(
    '📂 Listando pastas encontradas para tentar achar seus arquivos:'
  );
  const files = fs.readdirSync('.');
  files.forEach((file) => {
    if (
      fs.statSync(file).isDirectory() &&
      file !== 'node_modules' &&
      file !== '.next'
    ) {
      console.log(
        `   - Encontrei a pasta: [ ${file} ] (Seus arquivos podem estar aqui dentro!)`
      );
    }
  });
} else {
  console.log("✅ Pasta 'app' encontrada no lugar certo.");
}

// 2. Força a criação dos arquivos de configuração corretos
console.log('🛠️  Recriando arquivos de configuração...');

const babelConfig = { presets: ['next/babel'] };
fs.writeFileSync('.babelrc', JSON.stringify(babelConfig, null, 2));
console.log('   -> .babelrc recriado.');

const nextConfig = `
const nextConfig = {
  reactStrictMode: true,
  swcMinify: false,
};
module.exports = nextConfig;
`;
fs.writeFileSync('next.config.js', nextConfig.trim());
console.log('   -> next.config.js recriado.');

console.log(
  "🏁 FIM. Se apareceu erro na pasta 'app', mova os arquivos para a raiz!"
);
