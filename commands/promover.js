module.exports = {
  name: 'promover',
  description: 'Promove o membro mencionado',
  execute(message) {
    const membro = message.mentions.members.first();
    if (!membro) return message.reply('Menciona alguém para promover.');
    const cargo = message.guild.roles.cache.find(role => role.name === 'ALUNO');
    const novo = message.guild.roles.cache.find(role => role.name === 'SOLDADO');
    if (cargo && novo && membro.roles.cache.has(cargo.id)) {
      membro.roles.remove(cargo);
      membro.roles.add(novo);
      message.channel.send(`✅ ${membro} foi promovido para SOLDADO.`);
    } else {
      message.reply('Não foi possível promover.');
    }
  }
};