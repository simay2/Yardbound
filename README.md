# Yarnbound
A hand-drawn house explored one room at a time. Guide the white kitten with a blue eye patch through a daily dream, defeat the boss in the attic and run home to hug your human.

## Play
Select Play dream. Move with WASD or arrow keys. Click the floor to cast the yarn or press Space to aim at the nearest enemy. Move sideways before reeling to pull the thread through a foe for extra damage. Escape pauses. Touchscreens have a movement pad and a cast button.

Every day is a different dream, the same for every player:
- **The house.** You start in the peaceful living room; the north door leads to the bedroom. Three combat rooms are drawn from six (dining room, kitchen, library, bathroom, conservatory, playroom) and the doorways between them change daily. The attic holds the boss of the day; after the boss falls, a door opens to your human's room – reach them for a hug to finish the dream. Doors open when a room is cleared, and the hint names the next room.
- **Rule of the day.** Windy night (faster projectiles), Catnip night (faster cat, one heart less), Full moon (enemies +1 heart), Sleepy house (slower attacks) or Candlelight (darkness around the cat).
- **Item of the day** on the bedroom footstool: long scarf (longer cast, +1 heart), jingle bell (hits make enemies dizzy), sardine (six hearts, two restored), golden thimble (reeling deals 3 damage), plush mouse (takes one hit per room), teddy bear (each cleared room restores a heart), paw slippers (faster cat, puddles don't slow you), wizard hat (immune to Medusa's stone gaze, longer safety after a hit), feather wand (much faster yarn) or cardboard box (stand still to hide; attacks bounce off, casting jumps you out).
- **Guests.** Each combat room draws a lineup from a harder tier: plush unicorn, coin trickster, Felix, wind-up mice, dusty moth, haunted teapot, phoenix (ember trail, rises once from its ashes), little dragon (fire breath), guard dog (bark rings), the sneaky cucumber (pops up next to the cat), a spray bottle (puddles slow you), a kitsune (orbiting foxfire), a storm cloud (lightning strikes beneath it) and a gargoyle (stone until you come close). The Mirror Witch sometimes brings a helper; her spread widens below half health.
- **Boss of the day.** The Mirror Witch (apple fans), Medusa (run away when her eyes glow or turn to stone; slithering snakes), the Giant (leaps onto your spot and showers rubble; hurls boulders), Loki (dagger fans; vanishes and leaves copies that cast no shadow) the Sphinx (sweeping sun rays; sand bolts), Cerberus (fire from three heads, a charge that dazes it on furniture, rolling howls), the Kraken (marked tentacle slams; ink puddles) or the Minotaur (charges until it hits a wall and is dazed for double damage; a returning axe). Every boss grows fiercer below half health.

## Local preview
Run `py -m http.server 8000 --bind 127.0.0.1 --directory dist` on Windows and open http://127.0.0.1:8000. On macOS or Linux use python3 in place of py. Dev mode turns on automatically on localhost/127.0.0.1 (or anywhere with ?dev). Change days with the ◀ ▶ buttons next to the date, the date picker, the Today button, or the [ and ] keys outside of a fight; jump straight to a day with ?day=2026-12-24. Regular players never see these controls. The game uses HTML Canvas with self-contained artwork.

## Reddit playtest
Use a Reddit developer account and a test community where you are a moderator. Set the name in devvit.json to your registered app name. Install Node.js 22 or newer, run `npm ci`, then `npx --yes devvit@0.15.6 login` and `npm run playtest -- YOUR_TEST_SUBREDDIT`. Open the moderator community menu and choose Create Yarnbound dream. The standalone site and Reddit post use the same client. The included server bundle was built locally. A live Reddit installation and hackathon submission require the developer's account.

## Files
dist/engine.js holds the combat and room logic. dist/game.js handles input, rendering and HUD. dist/rooms.js defines and draws the room kinds and their furniture; dist/sprites.js draws the characters and items.
