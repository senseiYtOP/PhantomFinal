const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

// 1. Simple Database Logic
const DB_FILE = './db.json';
const getDB = () => JSON.parse(fs.readFileSync(DB_FILE));
const saveDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data));

if (!fs.existsSync(DB_FILE)) saveDB({ prefix: "!", welcomeMsg: true });

// 2. Dashboard API Endpoints
app.post('/api/settings', (req, res) => {
    saveDB(req.body);
    res.json({ success: true });
});

app.get('/api/settings', (req, res) => {
    res.json(getDB());
});

// 3. Discord Bot Logic
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

client.on('messageCreate', (message) => {
    if (message.author.bot) return;
    const { prefix } = getDB();

    if (message.content === `${prefix}ping`) {
        message.reply('Pong! Dashboard prefix is working.');
    }
});

// 4. Start Everything
const PORT = 3001;
app.listen(PORT, () => console.log(`Dashboard API on port ${PORT}`));
client.login('MTQ4NDQyMTYxNDU5NzcwNTc3OA.GbOb6v.9GLTwrgAY7JoMVS8YVK4_dbSmhKK3C5v4TVkXo');