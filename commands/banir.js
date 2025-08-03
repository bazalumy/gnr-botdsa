module.exports = {
  name: 'banir',
  description: 'Bane um usuário do servidor',
  execute(message, args) {
    if (!message.member.permissions.has('BAN_MEMBERS')) return message.reply('Sem permissão!');
    const membro = message.mentions.members.first();
    if (!membro) return message.reply('Menciona alguém!');
    const motivo = args.slice(1).join(' ') || 'Sem motivo.';
    membro.ban({ reason: motivo }).then(() => {
      message.channel.send(`🚫 ${membro.user.tag} banido. Motivo: ${motivo}`);
    }).catch(() => message.reply('Erro ao banir.'));
  }
};