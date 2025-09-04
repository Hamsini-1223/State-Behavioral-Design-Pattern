import { MediaPlayer } from "./models/mediaPlayer";
import { ReadyState } from "./models/readyState";

try {
  console.log("🎵 === Media Player State Pattern Demo ===\n");

  let player: MediaPlayer;
  player = new MediaPlayer(new ReadyState(null as any));
  player.setState(new ReadyState(player));

  function showStatus() {
    try {
      console.log(
        `📱 Status: ${player.getCurrentStateName()} | Song: ${
          player.currentSong
        }\n`
      );
    } catch (error) {
      console.error("Error showing status:", error);
    }
  }

  console.log("1. Starting in Ready state:");
  showStatus();
  player.next();
  player.previous();
  showStatus();

  console.log("2. Press play to start music:");
  player.play();
  showStatus();

  console.log("3. In Playing state - same buttons, different behavior:");
  player.next();
  player.previous();
  showStatus();

  console.log("4. Press play again to pause:");
  player.play();
  showStatus();

  console.log("5. Lock the player:");
  player.lock();
  showStatus();

  console.log("6. Try buttons while locked:");
  player.play();
  player.next();
  showStatus();

  console.log("7. Unlock the player:");
  player.lock();
  showStatus();

  console.log(
    "✅ Demo complete! Run 'npm run interactive' for hands-on experience."
  );
} catch (error) {
  console.error("Demo error:", error);
  process.exit(1);
}
