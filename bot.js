import { Client, Events, GatewayIntentBits } from "discord.js";
import { config } from "dotenv";
import * as testCommand from "./commands/testCommand.js"

config();


let games = [];



// Create a new client instance
const client = new Client({
    intents: [GatewayIntentBits.Guilds],
});

// When the client is ready, run this code (only once)
client.once(Events.ClientReady, readyDiscord);

// Login to Discord with your client's token
client.login(process.env.TOKEN);

function readyDiscord() {
    console.log('💖');
}

client.on(Events.InteractionCreate, handleInteraction);

async function handleInteraction(interaction) {
    if (!interaction.isCommand()) return;
	switch(interaction.commandName){
		case "muffin":
			await testCommand.execute(interaction);
			break;
		case "challenge":
			await challenge.execute(interaction);
			break;
		default:
			break;
	}
}