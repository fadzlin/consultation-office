# Winter street: WorkAdventure map (58 x 25 tiles)

Students start on the Metro Station stairs, walk east along the lit pavement, can visit
the Christmas market, and reach the Consultation Office door.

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
Layers: start, collisions, ground, twinkle-*, floorLayer (empty, needed by WorkAdventure), above, above-twinkle-*.
Keep each twinkle layer under 500 filled tiles. Bigger animated layers draw wrong
pictures in the current WorkAdventure.
The collisions layer uses a transparent tile, so it looks empty in Tiled.

## Music
The music-box tune (public/musicbox-market.mp3, composed for this map) starts when an avatar
steps into the Christmas market and stops on leaving. It is the marketMusic area.

## Not done yet
There is no room behind the office door. Nothing happens there for now.
The twinkle fix was checked in the same graphics engine, not yet in a live room.
