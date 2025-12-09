module.exports.data = {
    name: 'av',
    description: 'See the avatar of a user',
    type: 1,
    options: [{
        name: 'user',
        description: 'The user to see the avatar',
        type: 6,
        required: false
    }],
    integration_type: [0, 1],
    contexts: [0, 1, 2],
}

module.exports.execute = async (interaction, client) => {
    const user = interaction.options.getUser('user') || interaction.user;
    interaction.reply(user.avatarURL({ dynamic: true, size: 512 }));
    return;
}