module.exports = {
  name: 'desmute',
  description: 'Desmuta um membro',
  execute(message) {
    const membro = message.mentions.members.first();
    if (!membro) return message.reply('Menciona alguém!');
    const mute = message.guild.roles.cache.find(role => role.name === 'Mutado');
    if (!mute) return message.reply('Cargo "Mutado" não encontrado.');
    membro.roles.remove(mute);
    message.channel.send(`🔊 ${membro.user.tag} foi desmutado.`);
  }
};