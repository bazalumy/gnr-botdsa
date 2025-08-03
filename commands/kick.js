module.exports = {
  name: 'kick',
  description: 'Expulsa um membro',
  execute(message, args) {
    if (!message.member.permissions.has('KICK_MEMBERS')) return message.reply('Sem permissão!');
    const membro = message.mentions.members.first();
    if (!membro) return message.reply('Menciona um membro!');
    membro.kick().then(() => {
      message.channel.send(`👢 ${membro.user.tag} foi expulso!`);
    }).catch(() => message.reply('Erro ao expulsar.'));
  }
};