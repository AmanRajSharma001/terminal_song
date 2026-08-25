const fs = require("fs");

const path = "./songs";
const songs = fs.readdirSync(path).filter((el) => el.endsWith(".mp3"));

let selected = 0;
let player = null;
let isPaused = false;

(async () => {

    const audio = (await import("audio")).default;

    console.log("🎶 Welcome to the Songs App 🎶\n");

    process.stdin.setEncoding("utf-8");
    process.stdin.setRawMode(true);
    process.stdin.resume();

    showSongs();

    process.stdin.on("data", async (input) => {

        if (input === "q") {
            quit();
            return;
        }

        if (input === "\r") {
            await playSong(selected);
            return;
        }

        if (input === "p") {
            pause();
            return;
        }

        if (input === "r") {
            resume();
            return;
        }

        if (input === "\x1b[A") {

            // UP
            if (selected > 0) {
                selected--;

                process.stdout.write(`\x1b[${songs.length}A`);
                showSongs();
            }

        } else if (input === "\x1b[B") {

            // DOWN
            if (selected < songs.length - 1) {
                selected++;

                process.stdout.write(`\x1b[${songs.length}A`);
                showSongs();
            }

        }

    });

    function showSongs() {

        for (let i = 0; i < songs.length; i++) {

            process.stdout.write("\x1b[2K");

            if (i === selected) {
                console.log(`=> ${i + 1}: ${songs[i]}`);
            } else {
                console.log(`   ${i + 1}: ${songs[i]}`);
            }

        }

    }

    async function playSong(index) {

        // Stop and remove previous song
        if (player) {
            player.stop();
            player.dispose();
            player = null;
        }

        // Load selected song
        player = await audio(`./songs/${songs[index]}`);

        // New song starts unpaused
        isPaused = false;

        player.on("timeupdate", () => {
            updateProgress();
        });

        // Play
        player.play();

    }

    function pause() {

        if (player && !isPaused) {
            player.pause();
            isPaused = true;
        }

    }

    function resume() {

        if (player && isPaused) {
            player.resume();
            isPaused = false;
        }

    }

    function quit() {

        if (player) {
            player.stop();
            player.dispose();
            player = null;
        }

        process.stdin.setRawMode(false);
        process.stdin.pause();

        process.exit(0);
    }

    function updateProgress() {
    
        if (!player || !player.duration) {
            return;
        }
    
        const percentage =
            (player.currentTime / player.duration) * 100;
    
        const barLength = 20;
    
        const filledLength =
            Math.floor((percentage / 100) * barLength);
    
        const bar =
            "█".repeat(filledLength) +
            "░".repeat(barLength - filledLength);
    
        process.stdout.write(
            `\r\x1b[2K[${bar}] ${percentage.toFixed(0)}%`
        );
    }
})();


//player.seek(player.currenttime+10) to get it to move 10 second ahead