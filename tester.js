// const fs = require("fs");

// const songs = fs
//   .readdirSync("./songs")
//   .filter((file) => file.endsWith(".mp3"));

// (async () => {
//     const audio = (await import("audio")).default;

//     const player = await audio("./songs/sample-25s.mp3");

//     console.log("Duration:", player.duration);

//     player.play();

//     setTimeout(() => {
//         console.log("Pausing...");
//         console.log("Current time before pause:", player.currentTime);

//         player.pause();

//         console.log("Current time after pause:", player.currentTime);
//     }, 5000);

//     setTimeout(() => {
//         console.log("10 seconds have passed...");
//         console.log("Current time before resume:", player.currentTime);

//         player.resume();

//         console.log("Current time after resume:", player.currentTime);
//     }, 15000);
// })();

(async () => {
    const audio = (await import("audio")).default;

    const player = await audio("./songs/sample-25s.mp3");

    console.log("Playing...");
    player.play();

    setTimeout(() => {
        console.log("Stopping...");
        player.stop();

        console.log("Disposing...");
        player.dispose();

        console.log("Exiting...");
        process.exit(0);
    }, 5000);
})();