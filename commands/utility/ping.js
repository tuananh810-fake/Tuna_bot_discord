module.exports.data = {
    name: 'ping',
    description: 'Ping of the bot',
    type: 1,
    options: [],
    integration_type: [0, 1],
    contexts: [0, 1, 2],
}

module.exports.execute = async (interaction, client) => {
    const ping = client.ws.ping;
    interaction.reply(ping);
    return;
}