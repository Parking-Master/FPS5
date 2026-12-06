# <img src="/favicon.png" width="30"> FPS5
A browser FPS game based off of Halo 4 and Halo Infinite, made with pure JavaScript.

FPS5 has a Lobby style multiplayer experience along with 8 maps, 17 weapons, and 2 characters to choose from.

<img width="20%" src="https://github.com/user-attachments/assets/07bef72e-d483-46f1-bd9e-430575a712f9">
<img width="20%" src="https://github.com/user-attachments/assets/d82d5586-261a-44c9-a976-e83e23105be8" />
<img width="20%" src="https://github.com/user-attachments/assets/1be43ec4-5fe2-4288-ac87-5fe112fdd5d2" />
<img width="20%" src="https://github.com/user-attachments/assets/e7955429-4982-4f3b-837c-e37abcc5d4a7" />

## The inspiration
No modern FPS games exist yet that you can play on any device from your browser, so the FPS series is built around the idea of a modern multiplayer shooter that you don't need to install or buy.

You just go to the game, click <kbd>__Find Lobby__</kbd>, and click a lobby that interests you. You don't need to have a super high-end computer to play it and it's completely free.

## Where do I play it?
FPS5 is now available to play at:
<br>
<kbd>[5.fps.webredirect.org](https://5.fps.webredirect.org)</kbd>
<br>

## Comparison
### Performance
The biggest performance difference compared to FPS-X is loading speed. In its best conditions (1-player game and lowest amount of resources), FPS-X took 1 minute and 1 second to load everything, while FPS5 took only 25 seconds! This is due to the new method of loading models in FPS5. In all other FPS games, every model in the game was loaded (every single weapon, every character, every vehicle) even though only around 25% of them were actually used during a game. FPS5 is the first game in the series to load only the required models and assets needed for the game, instead of loading every single model.

__Load Time__ | __FPS-X__ | __FPS5__
--- | --- | ---
Seconds | 61 | 25

Total load speed improvement: __244%__

In terms of framerate, the average for FPS-X on a standard Windows 11 laptop was around __23 FPS__. On the same device, FPS5 is averaging around __42 FPS__. This is a __1.8x__ increase in framerate since the last game. The main reason for this increase is due to using less `setInterval/setTimeout` calls in the game (and relying more on the browser's built-in `requestAnimationFrame`), lower resolution textures, and less memory usage.

__Framerate__ | __FPS-X__ | __FPS5__
--- | --- | ---
Per Second | 23 | 42

Total framerate improvement: __183%__

### Fun & User-experience
We brought back a lot of things from the original FPS that players liked, such as lobbies, a world chat, and several old in-game weapons and maps.

### Lobbies
The last game to have lobbies was FPS2. FPS3 and FPS-X both used a modern automatic search, where players simply pick their preferred game, click search, and if another player has matching game options, it will start a game with them. In FPS5 we brought back lobbies, but even better. We added halo-style sandbox options when you create a lobby, so that you can customize in the game, from player loadouts all the way to respawn time. The possibilites are endless.

### World Chat
That's right! We brought back the World Chat last seen in FPS3. Just like before, you don't need to be logged in to chat. The chat gives you the ability to chat with any other FPS5 player in the world in real-time, with the ability to invite users to games, request 1v1 games, and view other players' profiles. Just make sure to follow the [chatroom rules](https://5.fps.webredirect.org/chat-rules.html) and have fun!

### Forge Mode
Last seen in FPS2, the forge mode allows players to build custom maps and publish them to the cloud, where other players can choose your map from the menu and play on it. Though the idea was the same in FPS and FPS2 for the Forge Mode, it was nothing like it is in FPS5. You can now pick a base map (8 to choose from), set a custom sky texture, import your own models, set object textures (preset textures you can choose from or you can upload your own), and add stuff like Spawn Points and Weapon Drops.

## Miscellaneous
### Maps
