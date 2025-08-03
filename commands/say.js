module.exports = {
  name: 'say',
  description: 'Faz o bot repetir sua mensagem',
  execute(message, args) {
    const texto = args.join(' ');
    if (!texto) return message.reply('Escreve algo!');
    message.delete();
    message.channel.send(texto);
  }
};