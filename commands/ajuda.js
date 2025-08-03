module.exports = {
  name: 'ajuda',
  description: 'Mostra os comandos disponíveis',
  execute(message) {
    message.channel.send('📋 Comandos disponíveis:\n!promover !rebaixar !kick !banir !limpar !say !mute !desmute');
  }
};