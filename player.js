const { spawn } = require("child_process");
const fs = require("fs");

// Read all the mp3 files
const path = "./songs";
const songs = fs.readdirSync(path).filter((el) => el.endsWith(".mp3"));

console.log(`🎶 Welcome to the Songs App 🎶\n`);

for (let i = 0; i < songs.length; i++) {
  console.log(`${i + 1}: ${songs[i].split(".")[0]}`);
}

console.log(`\n🎵 Select a number to play the song`);

process.stdin.setEncoding("utf-8");
process.stdin.setRawMode(true)

process.stdin.on("data", (input) => {
  // console.log(+input.toString());
  const userInput = input.trim().toString();
  if (userInput == 'q'){
    quit()
  }
  if (userInput == 'p'){
    pause();
    return;
  }
  if (userInput == 'r'){
    resume();
    return;
  }
  if (userInput > 0 && userInput < songs.length)
    player(+userInput);
});

let childProcess = null;

function player(userInput) {
  console.log(`Selected Song: ${songs[userInput - 1]}`);
  if (childProcess){
    childProcess.kill()
  }
  childProcess = spawn("afplay", [`./songs/${songs[userInput - 1]}`]);
  childProcess.on("close", () => {
    console.log("Song finished...");
    process.exit(0);
  });
}


function quit(){
  childProcess.kill();
  process.stdin.setRawMode(false);
  process.exit(0);
}

function pause(){
  if (childProcess){
      console.log("Song Paused: ")
      childProcess.kill("SIGSTOP")
  }
}

function resume(){
  if (childProcess){
      console.log("Song Resumed: ")
      childProcess.kill("SIGCONT")
  }
}
