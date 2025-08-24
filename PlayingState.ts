// PlayingState.ts - State when player is actively playing music

import { State } from "./State";
import { MediaPlayer } from "./MediaPlayer";
import { LockedState } from "./LockedState";
import { ReadyState } from "./ReadyState";

export class PlayingState extends State {
  constructor(private player: MediaPlayer) {
    super();
    this.player.isLocked = false;
    console.log("🎵 Player is playing");
  }

  play(): void {
    // Play button acts as pause when music is playing
    this.player.stopMusic();
    this.player.setState(new ReadyState(this.player));
  }

  lock(): void {
    this.player.setState(new LockedState(this.player));
  }

  next(): void {
    // While playing, next button skips to next song
    this.player.nextSong();
  }

  previous(): void {
    // While playing, previous button goes to previous song
    this.player.previousSong();
  }
}
