// ReadyState.ts - State when player is ready to play

import { State } from "./State";
import { MediaPlayer } from "./MediaPlayer";
import { LockedState } from "./LockedState";
import { PlayingState } from "./PlayingState";

export class ReadyState extends State {
  constructor(private player: MediaPlayer) {
    super();
    this.player.isLocked = false;
    console.log("⚡ Player ready");
  }

  play(): void {
    this.player.startMusic();
    this.player.setState(new PlayingState(this.player));
  }

  lock(): void {
    this.player.setState(new LockedState(this.player));
  }

  next(): void {
    this.player.nextSong();
  }

  previous(): void {
    this.player.previousSong();
  }
}
