import 'dotenv/config';
import { REST, Routes } from 'discord.js';

const commands = [
  {
    name: 'ping',
    description: 'Répond Pong!'
  }
];

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

const guildIds = process.env.GUILD_IDS.split(',').map((id) => id.trim());

(async () => {
  try {
    for (const guildId of guildIds) {
      await rest.put(
        Routes.applicationGuildCommands(process.env.CLIENT_ID, guildId),
        { body: commands }
      );
      console.log(`✅ Slash commands enregistrées sur la guilde ${guildId}`);
    }
  } catch (error) {
    console.error('❌ Erreur lors de l’enregistrement des commandes :', error);
  }
})();
