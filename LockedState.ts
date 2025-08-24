// LockedState.ts - State when player is locked

import { State } from "./State";
import { MediaPlayer } from "./MediaPlayer";
import { ReadyState } from "./ReadyState";
import { PlayingState } from "./PlayingState";

export class LockedState extends State {
  constructor(private player: MediaPlayer) {
    super();
    this.player.isLocked = true;
    console.log("🔒 Player locked");
  }

  play(): void {
    console.log("❌ Can't play - player is locked");
  }

  lock(): void {
    // Unlock the player - return to previous state
    if (this.player.isPlaying) {
      this.player.setState(new PlayingState(this.player));
    } else {
      this.player.setState(new ReadyState(this.player));
    }
  }

  next(): void {
    console.log("❌ Can't skip - player is locked");
  }

  previous(): void {
    console.log("❌ Can't go back - player is locked");
  }
}
