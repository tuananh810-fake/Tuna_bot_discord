module.exports.data = {
    name: 'user',
    description: 'Show user information',
    type: 1,
    options: [],
    integration_type: [0, 1],
    contexts: [0, 1, 2],
}

module.exports.execute = async (interaction, client) => {
    const user = interaction.user.tag;
    interaction.reply(user.toString());
    return;
}