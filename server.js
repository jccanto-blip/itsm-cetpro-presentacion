const express = require('express');
const path = require('path');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3001;
const HOST = '0.0.0.0';

app.use(express.static(process.cwd()));

app.listen(PORT, HOST, () => {
  const nets = os.networkInterfaces();
  console.log('');
  console.log('╔══════════════════════════════════════════════════════╗');
  console.log('║  PÁGINA DE PRESENTACIÓN — CETPRO CORCOVADO         ║');
  console.log('╚══════════════════════════════════════════════════════╝');
  console.log('');
  console.log('  📡 LOCAL:  http://localhost:' + PORT);
  Object.values(nets).forEach(iface => {
    iface.forEach(addr => {
      if (addr.family === 'IPv4' && !addr.internal) {
        console.log('  📡 LAN:    http://' + addr.address + ':' + PORT);
        console.log('  📱 QR:     El código QR se genera en la página');
      }
    });
  });
  console.log('');
  console.log('  🌐 INTERNET: npx ngrok http ' + PORT);
  console.log('');
});
