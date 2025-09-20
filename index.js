const { Client, GatewayIntentBits } = require("discord.js");
const axios = require("axios");
require("dotenv").config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages]
});

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
  sendShop(); // يرسل أول ما يفتح
  setInterval(sendShop, 24 * 60 * 60 * 1000); // كل 24 ساعة
});

async function sendShop() {
  try {
    const response = await axios.get("https://fortniteapi.io/v2/shop?lang=en", {
      headers: { Authorization: process.env.FORTNITE_API_KEY }
    });

    const shop = response.data;
    const channel = await client.channels.fetch(process.env.CHANNEL_ID);

    if (channel) {
      await channel.send("🛒 **Today's Fortnite Item Shop:**");

      shop.shop.forEach(item => {
        channel.send(item.displayName || "Unknown Item");
      });
    }
  } catch (err) {
    console.error("❌ Error fetching shop:", err.message);
  }
}

client.login(process.env.DISCORD_TOKEN);