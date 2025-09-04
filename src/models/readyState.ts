import { State } from "./state";
import { MediaPlayer } from "./mediaPlayer";
import { LockedState } from "./lockedState";
import { PlayingState } from "./playingState";

export class ReadyState extends State {
  constructor(private player: MediaPlayer | null) {
    super();
    if (player) {
      player.isLocked = false;
    }
    console.log("⚡ Player ready");
  }

  play(): void {
    try {
      if (!this.player) {
        console.log("❌ Player not initialized");
        return;
      }
      this.player.startMusic();
      this.player.setState(new PlayingState(this.player));
    } catch (error) {
      console.error("Error in ReadyState play:", error);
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
      console.error("Error in ReadyState lock:", error);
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
      console.error("Error in ReadyState next:", error);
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
      console.error("Error in ReadyState previous:", error);
    }
  }
}
