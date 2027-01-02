# Winter street and consultation office: WorkAdventure maps

- winter-street.tmj (58 x 25 tiles): students start on the Metro Station stairs, walk east along the lit
  pavement, can visit the Christmas market, and reach the Consultation Office door.
- office.tmj (26 x 17 tiles): walking into that door brings them here, in front of the lift.
  Walking up into the lift door takes them back to the street.

## Put it on GitHub Pages
1. Open https://github.com/workadventure/map-starter-kit, press "Use this template" and
   tick "Include all branches". The repository should be public.
2. Copy everything in this folder into the repository, keeping the folders.
3. In `.env`, set `UPLOAD_MODE=GH_PAGES` (comment out `UPLOAD_MODE=MAP_STORAGE`).
4. Commit and push to `master`, then wait for the GitHub Action to finish.
5. Open, with your own names for USER and REPO:
   https://play.workadventu.re/_/global/USER.github.io/REPO/winter-street.tmj

The starter kit's sample maps can be deleted.

## Edit in Tiled
Street layers: start, from-office, enter-office, collisions, ground, twinkle-*, floorLayer, above, above-twinkle-*.
Office layers: start, from-street, exit-street, collisions, ground, window, barista, floorLayer.
Keep each twinkle layer under 500 filled tiles. Bigger animated layers draw wrong
pictures in the current WorkAdventure.
The collisions layer uses a transparent tile, so it looks empty in Tiled.

## Music
The music-box tune (public/musicbox-market.mp3, composed for this map) starts when an avatar
steps into the Christmas market and stops on leaving. It is the marketMusic area.

## Wind
src/winter.ts plays one of five soft gusts (public/wind-gust-1.mp3 to 5, synthesised for this map)
every 30 to 60 seconds, each at its own loudness and pitch, and hushes while you are in a
conversation bubble. Change VOLUME_MIN, VOLUME_MAX, QUIET_MIN and QUIET_MAX at the top of that file.

## The office
- No video rooms. To talk, walk up to someone to start a bubble. Lock the bubble for a private consultation,
  as people standing nearby (even across a glass wall) can otherwise join.
- Waiting nook (bottom right): a silent zone, so no conversation bubbles there.
- The window has falling snow, a sparkling Tokyo Tower, twinkling stars and blinking red roof lights.

## Coffee corner
public/coffee-bar.mp3 (grinder, tamping, espresso machine, steam wand and cups, synthesised for this map) plays
while an avatar is around the counter. It is the coffeeSound area. Change audioVolume there to make it louder or softer.

The barista is part of the map (animated tiles), on a 19 second loop: grinds, brews, carries the cup along the bar,
sets it on the side counter and walks back. The sound does not follow the movements step by step.

## People in the office
Megat waits by the window: he watches the view, glances towards the lift, then turns round and taps his foot.
Sham stands by the counter with his coffee and takes a sip now and then. Both are part of the map (same layer as the barista).
Daozhi reads in an armchair in the waiting nook, then shuts his book to drink his coffee.
Kanata checks in at the reception desk, glancing about while she waits.

## Reception and lift
The receptionist (part of the map) sits typing, his face lit by the monitor. src/office.ts plays public/lift-ding.mp3
when someone arrives at or steps up to the lift; change VOLUME there to make it louder or softer.

## Not tested yet
The lift chime, the receptionist and the lift exit have not been checked in a live WorkAdventure room.
