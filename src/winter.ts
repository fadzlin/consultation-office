/// <reference types="@workadventure/iframe-api-typings" />

// Winter street: a gust of wind now and then. Each visitor hears their own.
const GUSTS = [1, 2, 3, 4, 5].map((n) => `wind-gust-${n}.mp3`); // breeze, moan, whistle, two puffs, swell
const VOLUME_MIN = 0.08; // 0 (silent) to 1; each gust picks a level...
const VOLUME_MAX = 0.18; // ...between these two
const FIRST_AFTER = 5; // seconds after arriving
const QUIET_MIN = 18; // seconds of calm between gusts, chosen at random...
const QUIET_MAX = 50; // ...between these two

WA.onInit()
    .then(() => {
        const sounds = GUSTS.map((file) => WA.sound.loadSound(new URL(file, WA.room.mapURL).toString()));
        let playing: (typeof sounds)[number] | undefined;
        let talking = false;
        let last = -1;

        const later = (seconds: number) => window.setTimeout(blow, seconds * 1000);
        function blow() {
            if (!talking) {
                let next = Math.floor(Math.random() * sounds.length);
                if (next === last) next = (next + 1) % sounds.length;
                last = next;
                playing = sounds[next];
                const volume = VOLUME_MIN + Math.random() * (VOLUME_MAX - VOLUME_MIN);
                const rate = 0.88 + Math.random() * 0.24; // slower sounds deeper, faster sounds lighter
                playing.play({ volume, rate, loop: false, detune: 0, delay: 0, seek: 0, mute: false });
            }
            // the longest gust, slowed, is under 12 s, so gusts never overlap
            later(12 + QUIET_MIN + Math.random() * (QUIET_MAX - QUIET_MIN));
        }
        later(FIRST_AFTER);

        // No wind over a consultation: hush while you are in a conversation bubble.
        WA.player.proximityMeeting.onJoin().subscribe(() => {
            talking = true;
            playing?.stop();
        });
        WA.player.proximityMeeting.onLeave().subscribe(() => {
            talking = false;
        });
    })
    .catch((e) => console.error(e));

export {};
