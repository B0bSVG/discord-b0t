import 'dotenv/config';
import { Client, GatewayIntentBits, Events } from 'discord.js';

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once(Events.ClientReady, (c) => {
  console.log(`✅ Connecté en tant que ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    const reply = await interaction.reply({ content: '🏓 Pong !', fetchReply: true });
    const ping = reply.createdTimestamp - interaction.createdTimestamp;
    await interaction.editReply(`🏓 Pong ! Latence: ${ping}ms`);
  }
});

client.login(process.env.TOKEN);
