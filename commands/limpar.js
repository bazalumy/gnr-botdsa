module.exports = {
  name: 'limpar',
  description: 'Limpa mensagens',
  execute(message, args) {
    if (!message.member.permissions.has('MANAGE_MESSAGES')) return message.reply('Sem permissão!');
    const quantidade = parseInt(args[0], 10);
    if (isNaN(quantidade) || quantidade <= 0) return message.reply('Coloca um número válido!');
    message.channel.bulkDelete(quantidade, true).then(() => {
      message.channel.send(`🧹 ${quantidade} mensagens limpas.`).then(msg => setTimeout(() => msg.delete(), 5000));
    });
  }
};