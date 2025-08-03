const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent
  ]
});

client.commands = new Collection();
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  client.commands.set(command.name, command);
}

client.on('ready', () => {
  console.log(`✅ Bot online como ${client.user.tag}`);
});

client.on('messageCreate', async message => {
  if (!message.content.startsWith('!') || message.author.bot) return;

  const args = message.content.slice(1).trim().split(/ +/);
  const commandName = args.shift().toLowerCase();
  const command = client.commands.get(commandName);
  if (command) {
    try {
      command.execute(message, args);
    } catch (error) {
      console.error(error);
      message.reply('Houve um erro ao executar esse comando!');
    }
  }
});

client.on('guildMemberAdd', member => {
  const channel = member.guild.channels.cache.find(c => c.name === '📥・entradas');
  if (channel) channel.send(`👮‍♂️ ${member.user} entrou no servidor!`);
});

client.on('guildMemberRemove', member => {
  const channel = member.guild.channels.cache.find(c => c.name === '📤・saídas');
  if (channel) channel.send(`🚪 ${member.user.tag} saiu do servidor!`);
});

client.login(process.env.TOKEN);
