# <img src="/favicon.png" width="30"> FPS5
A multiplayer browser FPS game based off of Halo 4 and Halo Infinite, made with pure JavaScript.

FPS5 has a Lobby style multiplayer experience along with 8 maps, 17 weapons, and 2 characters to choose from.

<img width="20%" src="https://github.com/user-attachments/assets/07bef72e-d483-46f1-bd9e-430575a712f9">
<img width="20%" src="https://github.com/user-attachments/assets/d82d5586-261a-44c9-a976-e83e23105be8" />
<img width="20%" src="https://github.com/user-attachments/assets/1be43ec4-5fe2-4288-ac87-5fe112fdd5d2" />
<img width="20%" src="https://github.com/user-attachments/assets/e7955429-4982-4f3b-837c-e37abcc5d4a7" />

## The inspiration
No modern FPS games exist yet that you can play on any device from your browser, so the FPS series is built around the idea of a modern multiplayer shooter that you don't need to install or buy.

You just go to the game, click <kbd>__Find Lobby__</kbd>, and click a lobby that interests you. You don't need to have a super high-end computer to play it and it's completely free.

## Great, now where do I play it?
FPS5 is now available to play at:
<br>
<br>
[`5.fps.webredirect.org`](https://5.fps.webredirect.org)
<br>
<br>
If you experience any bugs in the game, you can open an [Issue](https://github.com/Parking-Master/FPS5/issues) and let us know.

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

### Compatibility
FPS5 is the most compatible FPS game we've ever built. It has been successfully tested on iPad 9th gen Safari, iPhone 13 Safari, Windows 11 Firefox 120+, and Macbook Pro 2025 Safari. It is also cross-platform, supporting Touch Screen, Xbox Controller, and Keyboard/Mouse gameplay.

### Fun & User-experience
We brought back a lot of things from the original FPS that players liked, such as lobbies, a world chat, and several old in-game weapons and maps.

#### Lobbies
The last game to have lobbies was FPS2. FPS3 and FPS-X both used a modern automatic search, where players simply pick their preferred game, click search, and if another player has matching game options, it will start a game with them. In FPS5 we brought back lobbies, but even better. We added halo-style sandbox options when you create a lobby, so that you can customize in the game, from player loadouts all the way to respawn time. The possibilites are endless.

#### World Chat
That's right! We brought back the World Chat last seen in FPS3. Just like before, you don't need to be logged in to chat. The chat gives you the ability to chat with any other FPS5 player in the world in real-time, with the ability to invite users to games, request 1v1 games, and view other players' profiles. Just make sure to follow the [chatroom rules](https://5.fps.webredirect.org/chat-rules.html) and have fun!

#### Forge Mode
Last seen in FPS2, the forge mode allows players to build custom maps and publish them to the cloud, where other players can choose your map from the menu and play on it. Though the idea was the same in FPS and FPS2 for the Forge Mode, it was nothing like it is in FPS5. You can now pick a base map (8 to choose from), set a custom sky texture, import your own models, set object textures (preset textures you can choose from or you can upload your own), and add stuff like Spawn Points and Weapon Drops.

## Miscellaneous
### Maps
<h3 align="center">Cargo Port</h3>

_<p align="center">"As seen in every FPS game, this is an active Cargo Container Storage Unit with no way out. Holds up to 4 players."</p>_
<img src="/images/maps/Cargo_Port.png" alt="Cargo Port">
<br>
<h3 align="center">Lihid</h3>

_<p align="center">"Just inland of California, this storage unit was once used for storing gold during the Gold Rush, but was abandoned shortly after. Holds up to 6 players."</p>_
<img src="/images/maps/Lihid.png" alt="Lihid">
<br>
<h3 align="center">Haven</h3>

_<p align="center">"Resting high above Requiem’s surface, harmonic-resonance platforms appear to facilitate the monitoring and management of the shield world’s solar preservation system. These elaborate machines enable artificial planets to support their immense populations of indigenous life. Holds up to 8 players."</p>_
<img src="/images/maps/Haven.png" alt="Haven">
<br>
<h3 align="center">Standoff</h3>

_<p align="center">"A small deserted town somewhere in east Mexico that now serves as a battlefield. Holds up to 6 players."</p>_
<img src="/images/maps/Standoff.png" alt="Standoff">
<br>
<h3 align="center">Ghost City</h3>

_<p align="center">"Spacious city map with old buildings. Its long but narrow style makes it perfect for 1v1 matches. Holds up to 4 players."</p>_
<img src="/images/maps/Ghost_City.png" alt="Ghost City">
<br>
<h3 align="center">Abandoned City</h3>

_<p align="center">"An old abandoned city map with lots of room and hiding spots on top of buildings. Good for sniper matches. Holds up to 8 players."</p>_
<img src="/images/maps/Abandoned_City.png" alt="Abandoned City">
<br>
<h3 align="center">Vertex</h3>

_<p align="center">"Nicknamed "The Floating Forest" because of its high altitude in the mountains, Vertex (meaning "Vertical Existence") is one of the most popular planets in its universe because of its unlimited scenery and hospitality. Holds up to 8 players."</p>_
<img src="/images/maps/Vertex.png" alt="Vertex">
<br>
<h3 align="center">Apex</h3>

_<p align="center">"After a 100-mile-radius asteroid collided with planet Vertex millions of years ago, Apex (meaning "Alternate Existence") is a dwarf planet that was broken off of Vertex and forcibly thrown out of the greener part of space. It is now a highly toxic desert, far from any civilization. Holds up to 4 players."</p>_
<img src="/images/maps/Apex.png" alt="Apex">

### Weapons
#### AK-74 Assault Rifle
Basic fully-automatic Assault Rifle. Delivers more power than the common AK-47 due to its 5.45x39mm ammunition rather than the usual 7.62x39mm.

<kbd><img src="/images/weapon-previews/AK-74.png" width="200"></kbd>

- Damage (per shot): 10%
- Headshot Damage (per shot): 11%
- Accuracy: 3/10
- Range: 4.3/10
- Fire Rate: 6.4/10

#### AR-15 Precision Rifle
We took the typical AR-15 and made it a semi-automatic Marksman Rifle. Comes with a tactical night vision scope for better accuracy, and armor-piercing 5.56 rounds for more damage.

<kbd><img src="/images/weapon-previews/AR-15.png" width="200"></kbd>

- Damage (per shot): 20%
- Headshot Damage (per shot): 40%
- Accuracy: 8.7/10
- Range: 6.6/10
- Fire Rate: 9.5/10

#### Ace-35r Battle Rifle
As seen as the default weapon in the original FPS, this burst-fire Battle Rifle splits accuracy and fire rate perfectly to form a unique rifle fit for any battlefield.

<kbd><img src="/images/weapon-previews/Ace-35r.png" width="200"></kbd>

- Damage (per burst fire): 27%
- Headshot Damage (per burst fire): 39%
- Accuracy: 3.6/10
- Range: 5/10
- Fire Rate: 9.6/10

#### SCAR-H Sub Machine Gun
Essentially a hybrid between an AR and SMG, this fully-automatic SCAR-H delivers great power to make up for its low amount of ammo and low accuracy.

<kbd><img src="/images/weapon-previews/SCAR-H.png" width="200"></kbd>

- Damage (per shot): 9%
- Headshot Damage (per shot): 10%
- Accuracy: 2.5/10
- Range: 4/10
- Fire Rate: 6.5/10

#### 30-SST Mini UZI
The 30-SST fires so fast that it can fire 2 or 3 rounds in the time it takes you to blink. Its high amount of ammo and fire rate make up for its low damage.

<kbd><img src="/images/weapon-previews/30-SST.png" width="200"></kbd>

- Damage (per shot): 5%
- Headshot Damage (per shot): 5%
- Accuracy: 2.2/10
- Range: 4/10
- Fire Rate: 9.7/10

#### Machine Gun
This hand-held LMG fires .50BMG rounds at high precision, fire rate, and with lots of ammo, making it one of the most powerful weapons in the game. A similar weapon is also equipped as Warthog turrets by default.

<kbd><img src="/images/weapon-previews/Machine-Gun.png" width="200"></kbd>

- Damage (per shot): 10%
- Headshot Damage (per shot): 10%
- Accuracy: 8/10
- Range: 10/10
- Fire Rate: 9.2/10

#### Remington 870 Shotgun
12 guage shotgun that packs a punch at close range. Similar to the Halo 4 shotgun which instantly takes out enemies when close enough.

<kbd><img src="/images/weapon-previews/SCAR-H.png" width="200"></kbd>

- Damage (per buckshot pellet): 23%
- Headshot Damage (per buckshot pellet): 25%
- Accuracy: 2/10
- Range: 3.5/10
- Fire Rate: 7/10

#### HK-G28 Sniper Rifle
Heavy Sniper Rifle that fires .50BMG armor-piercing rounds. The FPS5 version was slightly modified to have an extended barrel for better accuracy.

<kbd><img src="/images/weapon-previews/HK-G28.png" width="200"></kbd>

- Damage (per shot): 50%
- Headshot Damage (per shot): 100%+
- Accuracy: 9.8/10
- Range: 10/10
- Fire Rate: 3.9/10

#### Ruger-RPR Sniper Rifle
Even though we call it a Sniper Rifle, the Ruger RPR is technically a Precision Rifle, but due to its accuracy and high power, it is intended more for snipers.

<kbd><img src="/images/weapon-previews/Ruger-RPR.png" width="200"></kbd>

- Damage (per shot): 60%
- Headshot Damage (per shot): 100%+
- Accuracy: 9.9/10
- Range: 10/10
- Fire Rate: 7.8/10

#### FN-502 Pistol
Basic 9mm Pistol that holds a decent amount of ammo and has great damage, even at long distances.

<kbd><img src="/images/weapon-previews/FN-502.png" width="200"></kbd>

- Damage (per shot): 18%
- Headshot Damage (per shot): 24%
- Accuracy: 8/10
- Range: 6/10
- Fire Rate: 9.5/10

#### XD Mod.2 Compact Pistol
Very compact and lightweight pistol with suprising power thanks to armor-piercing 9mm rounds (yes, armor-piercing rounds in a pistol). Very easy to aim and good for beginner shooters.

<kbd><img src="/images/weapon-previews/XD-Mod-2.png" width="200"></kbd>

- Damage (per shot): 16%
- Headshot Damage (per shot): 26%
- Accuracy: 8.4/10
- Range: 6.5/10
- Fire Rate: 9.2/10

#### .50AE Desert Eagle
No explanation needed. Beautifully designed pistol that fires .50AE. Its large amount of recoil and power makes it feel like a hand-held Sniper Rifle rather than a pistol.

<kbd><img src="/images/weapon-previews/Desert-Eagle.png" width="200"></kbd>

- Damage (per shot): 21%
- Headshot Damage (per shot): 28%
- Accuracy: 5/10
- Range: 9.1/10
- Fire Rate: 4.1/10

#### Cell Phone Gun
Not the greatest due to extremely low accuracy and only firing one round, though the rounds do deliver quite a punch if they even end up hitting the target. The handle folds inward to form what looks like an iPhone, tricking enemies.

<kbd><img src="/images/weapon-previews/Phone-Gun.png" width="200"></kbd>

- Damage (per shot): 18%
- Headshot Damage (per shot): 24%
- Accuracy: 1/10
- Range: 3.9/10
- Fire Rate: 1/10

#### M319 Grenade Launcher
Halo Reach Grenade Launcher that fires powerful 40mm Detonating Rounds at great distance.

<kbd><img src="/images/weapon-previews/M319-Grenade-Launcher.png" width="200"></kbd>

- Damage (at closest possible distance): 100%+
- Accuracy: 8/10
- Range: 8/10
- Fire Rate: 2.8/10

#### Revolving Grenade Launcher
Similar to the M319 Grenade Launcher, firing 40mm Detonating Rounds, except this one rapid-fires 6 powerful grenades very quickly, making it easily the most powerful weapon in the game.

<kbd><img src="/images/weapon-previews/Grenade-Launcher.png" width="200"></kbd>

- Damage (per shot at closest possible distance): 100%+
- Accuracy: 8/10
- Range: 8/10
- Fire Rate: 10/10

#### SPNKr Rocket Launcher
Classic Halo SPNKr Rocket Launcher which has a wide explosion radius and holds 2 rockets at once with a rotating barrel.

<kbd><img src="/images/weapon-previews/Rocket-Launcher.png" width="200"></kbd>

- Damage (per shot at closest possible distance): 100%+
- Accuracy: 7/10
- Range: 10/10
- Fire Rate: 6.5/10

#### MLRS Rocket Cannon
Hand-held artilery weapon with a revolving barrel that holds 6 mini rockets, which can be rapid-fired.

<kbd><img src="/images/weapon-previews/MLRS.png" width="200"></kbd>

- Damage (per shot at closest possible distance): 50%
- Accuracy: 6.5/10
- Range: 10/10
- Fire Rate: 9.5/10

### Vehicles
#### 1960's Military Jeep
Classic Military Jeep with decent speed and horsepower. Not much cover from weapons due to lacking doors.

<kbd><img src="/images/vehicle-previews/Jeep.png" width="300"></kbd>

#### Halo 3 Warthog
Warthog from Halo 3 which supports rough terrain and hills thanks to its 1,000 HP. Much harder to destroy than the Jeep.

<kbd><img src="/images/vehicle-previews/Warthog.png" width="300"></kbd>

### Characters
#### Raven
Originally introduced in FPS3 as a Class I armor, The Raven is a newer Class II armor, offering things like advanced vision using tech goggles - along with upgraded armor abilities such as active camo.

<kbd><img src="/images/character-previews/Raven.gif" height="300"></kbd>

#### FOTUS
The FOTUS Armor, which stands for Fist Of The Unicorn Skin, is a metafictional joke character originally from Halo 4 multiplayer. The spike on its helmet is a reference to the "Unicorn" in the name.

<kbd><img src="/images/character-previews/FOTUS.gif" height="300"></kbd>

## Documentation

## Credits
Thanks to everyone in this list. This game wouldn't be possible without them.

## License
###### Copyright &copy; 2021-2026 Parking-Master
###### Copyright &copy; 2026 FPS5
Licensed under the [MIT License](/LICENSE).
