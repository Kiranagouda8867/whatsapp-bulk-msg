const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal'); // 👈 add this

let client;

const initWhatsApp = (onReady) => {
    client = new Client({
        authStrategy: new LocalAuth()
    });

    client.on('qr', (qr) => {
        // ✅ show QR in terminal
        qrcode.generate(qr, { small: true });
    });

    client.on('ready', () => {
        console.log('✅ WhatsApp ready!');
        onReady && onReady();
    });

    client.initialize();
};

const getClient = () => client;

module.exports = { initWhatsApp, getClient };