import { State } from "./state";
import { MediaPlayer } from "./mediaPlayer";
import { ReadyState } from "./readyState";
import { PlayingState } from "./playingState";

export class LockedState extends State {
  constructor(private player: MediaPlayer | null) {
    super();
    if (player) {
      player.isLocked = true;
    }
    console.log("🔒 Player locked");
  }

  play(): void {
    console.log("❌ Can't play - player is locked");
  }

  lock(): void {
    try {
      if (!this.player) {
        console.log("❌ Player not initialized");
        return;
      }
      if (this.player.isPlaying) {
        this.player.setState(new PlayingState(this.player));
      } else {
        this.player.setState(new ReadyState(this.player));
      }
    } catch (error) {
      console.error("Error in LockedState lock:", error);
    }
  }

  next(): void {
    console.log("❌ Can't skip - player is locked");
  }

  previous(): void {
    console.log("❌ Can't go back - player is locked");
  }
}
