// MediaPlayer.ts - Context class that delegates behavior to current state

import { State } from './State';

export class MediaPlayer {
  private state: State;
  public isPlaying = false;
  public currentSong = 1;
  public isLocked = false;

  constructor(initialState: State) {
    this.state = initialState;
  }

  setState(newState: State): void {
    this.state = newState;
  }

  getCurrentStateName(): string {
    if (this.isLocked) return "🔒 Locked";
    return this.isPlaying ? "🎵 Playing" : "⚡ Ready";
  }

  // Delegate all button actions to current state
  play(): void {
    this.state.play();
  }

  lock(): void {
    this.state.lock();
  }

  next(): void {
    this.state.next();
  }

  previous(): void {
    this.state.previous();
  }

  // Service methods that states can use
  startMusic(): void {
    this.isPlaying = true;
    console.log(`▶️ Playing song ${this.currentSong}`);
  }

  stopMusic(): void {
    this.isPlaying = false;
    console.log("⏸️ Music stopped");
  }

  nextSong(): void {
    this.currentSong++;
    console.log(`⏭️ Next song: ${this.currentSong}`);
  }

  previousSong(): void {
    if (this.currentSong > 1) {
      this.currentSong--;
    }
    console.log(`⏮️ Previous song: ${this.currentSong}`);
  }
}