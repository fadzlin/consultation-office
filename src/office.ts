/// <reference types="@workadventure/iframe-api-typings" />

// Consultation office: a chime when you step up to the lift, or arrive in front of it.
const VOLUME = 0.35; // 0 (silent) to 1

WA.onInit()
    .then(async () => {
        const ding = WA.sound.loadSound(new URL('lift-ding.mp3', WA.room.mapURL).toString());
        let last = 0;
        const chime = () => {
            if (Date.now() - last < 5000) return; // no stuttering when someone paces about
            last = Date.now();
            ding.play({ volume: VOLUME, loop: false, rate: 1, detune: 0, delay: 0, seek: 0, mute: false });
        };
        WA.room.area.onEnter('liftDing').subscribe(chime);
        const { x, y } = await WA.player.getPosition();
        if (x >= 480 && x < 640 && y >= 448 && y < 512) chime(); // arrived straight into the spot
    })
    .catch((e) => console.error(e));
