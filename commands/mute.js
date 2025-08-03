module.exports = {
  name: 'mute',
  description: 'Muta um membro',
  execute(message) {
    const membro = message.mentions.members.first();
    if (!membro) return message.reply('Menciona alguém!');
    const mute = message.guild.roles.cache.find(role => role.name === 'Mutado');
    if (!mute) return message.reply('Cria o cargo "Mutado".');
    membro.roles.add(mute);
    message.channel.send(`🔇 ${membro.user.tag} foi mutado.`);
  }
};