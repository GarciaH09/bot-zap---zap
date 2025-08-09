const qrcode = require('qrcode-terminal');
const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        headless: true
    }
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot conectado!');
});

client.on('message', async (msg) => {
    const chat = await msg.getChat();

    if (msg.body === '!ping') {
        msg.reply('pong');
    } else if (msg.body === '!sorteio') {
        const numero = Math.floor(Math.random() * 100) + 1;
        msg.reply(`🎉 O número sorteado foi: *${numero}*`);
    }
});
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Pressione Enter para sair...\n', () => {
  rl.close();
});

client.initialize();
