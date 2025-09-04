import { State } from "./state";
import { MediaPlayer } from "./mediaPlayer";
import { LockedState } from "./lockedState";
import { ReadyState } from "./readyState";

export class PlayingState extends State {
  constructor(private player: MediaPlayer | null) {
    super();
    if (player) {
      player.isLocked = false;
    }
    console.log("🎵 Player is playing");
  }

  play(): void {
    try {
      if (!this.player) {
        console.log("❌ Player not initialized");
        return;
      }
      this.player.stopMusic();
      this.player.setState(new ReadyState(this.player));
    } catch (error) {
      console.error("Error in PlayingState play:", error);
    }
  }

  lock(): void {
    try {
      if (!this.player) {
        console.log("❌ Player not initialized");
        return;
      }
      this.player.setState(new LockedState(this.player));
    } catch (error) {
      console.error("Error in PlayingState lock:", error);
    }
  }

  next(): void {
    try {
      if (!this.player) {
        console.log("❌ Player not initialized");
        return;
      }
      this.player.nextSong();
    } catch (error) {
      console.error("Error in PlayingState next:", error);
    }
  }

  previous(): void {
    try {
      if (!this.player) {
        console.log("❌ Player not initialized");
        return;
      }
      this.player.previousSong();
    } catch (error) {
      console.error("Error in PlayingState previous:", error);
    }
  }
}
