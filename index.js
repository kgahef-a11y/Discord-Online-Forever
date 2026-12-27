const Eris = require("eris");
const keep_alive = require('./keep_alive.js')

// Replace TOKEN with your bot account's token
const bot = new Eris(process.env.token);

bot.on("error", (err) => {
  console.error(err); // or your preferred logger
});

// Custom status (activity type 4 shows the "state" text)
bot.editStatus("online", {
  name: "Custom Status",
  type: 4,
  state: "777reselling.xyz | #1 SUP & INSTANT DEL1VERY",
});

bot.connect(); // Get the bot to connect to Discord
