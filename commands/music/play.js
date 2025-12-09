const { ApplicationCommandOptionType } = require('discord.js');
const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const play = require('play-dl');

module.exports.data = {
    name: 'play',
    description: 'Phát nhạc từ YouTube',
    type: 1,
    options: [
        {
            name: 'song',
            description: 'Link YouTube hoặc tên bài hát',
            type: ApplicationCommandOptionType.String,
            required: true,
        }
    ],
    integration_type: [0],
    contexts: [0],
};

module.exports.execute = async (interaction, client) => {
    const channel = interaction.member.voice.channel;
    if (!channel) {
        return interaction.reply('❌ Bạn phải vào kênh thoại trước để tôi có thể phát nhạc!');
    }

    await interaction.deferReply();

    try {
        const connection = joinVoiceChannel({
            channelId: channel.id,
            guildId: interaction.guild.id,
            adapterCreator: interaction.guild.voiceAdapterCreator,
        });

        const songQuery = interaction.options.getString('song');
        let stream;
        let title = "Music";

        if (songQuery.startsWith('http')) {
            stream = await play.stream(songQuery);
            const info = await play.video_basic_info(songQuery);
            title = info.video_details.title;
        } else {
            const searchResult = await play.search(songQuery, { limit: 1 });
            if (searchResult.length === 0) {
                return interaction.editReply('❌ Không tìm thấy bài hát nào!');
            }
            stream = await play.stream(searchResult[0].url);
            title = searchResult[0].title;
        }

        const resource = createAudioResource(stream.stream, {
            inputType: stream.type
        });

        const player = createAudioPlayer();
        player.play(resource);
        connection.subscribe(player);

        await interaction.editReply(`🎶 Đang phát: **${title}**`);

        player.on(AudioPlayerStatus.Idle, () => {
            // connection.destroy();
        });

    } catch (error) {
        console.error(error);
        await interaction.editReply('❌ Đã xảy ra lỗi khi cố gắng phát nhạc.');
    }
};