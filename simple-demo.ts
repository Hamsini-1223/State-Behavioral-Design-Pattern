// simple-demo.ts - Non-interactive demonstration

import { MediaPlayer } from "./MediaPlayer";
import { ReadyState } from "./ReadyState";

console.log("🎵 === Media Player State Pattern Demo ===\n");

// Create player starting in Ready state
const player = new MediaPlayer(new ReadyState(player));

function showStatus() {
  console.log(
    `📱 Status: ${player.getCurrentStateName()} | Song: ${player.currentSong}\n`
  );
}

console.log("1. Starting in Ready state:");
showStatus();
player.next(); // Should change song
player.previous(); // Should change song back
showStatus();

console.log("2. Press play to start music:");
player.play(); // Should start playing
showStatus();

console.log("3. In Playing state - same buttons, different behavior:");
player.next(); // Should skip to next song
player.previous(); // Should go to previous song
showStatus();

console.log("4. Press play again to pause:");
player.play(); // Should pause
showStatus();

console.log("5. Lock the player:");
player.lock(); // Should lock
showStatus();

console.log("6. Try buttons while locked:");
player.play(); // Should show error
player.next(); // Should show error
showStatus();

console.log("7. Unlock the player:");
player.lock(); // Should unlock
showStatus();

console.log(
  "✅ Demo complete! Run 'npm run interactive' for hands-on experience."
);

// Run: npx ts-node simple-demo.ts
