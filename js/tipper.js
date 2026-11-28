let tips = [
  "The FPS5 menu and game support gamepads such as Xbox Controllers. You can play FPS5 without even touching your keyboard!",
  "Want to customize your aim? You can easily tune your aiming, like mouse and gamepad sensitivity, on the Preferences page.",
  "Need help with something? We have FAQs and tutorials for almost everything you might be wondering, in the Help Menu.",
  "With an account, your points, loadout, preferences, and all of your settings will be synced across any device.",
  "You can chat with other players using the World Chat. You don't even need an account!",
  "Like this game? Check us out on GitHub! We make other games too. And feel free to star this repository if you want.",
  "When you customize your loadout in Preferences, click a weapon to show its stats and how it compares to other weapons.",
  "When you win a game, you get 100 bonus points on top of the points you've already earned."
];
function tip() {
  let tip = tips[Math.floor(Math.random() * tips.length)];
  Notiflix.Notify.info("Tip: " + tip, { position: "left-top", timeout: 3000, messageMaxLength: 300, info: { background: "#e2e4e8", textColor: "#000000", notiflixIconColor: "#000000" }});
}