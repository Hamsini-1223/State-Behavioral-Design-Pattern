import { State } from "./state";

export class MediaPlayer {
  private state: State;
  public isPlaying = false;
  public currentSong = 1;
  public isLocked = false;

  constructor(initialState: State) {
    if (!initialState) {
      throw new Error("Initial state is required");
    }
    this.state = initialState;
  }

  setState(newState: State): void {
    if (!newState) {
      throw new Error("New state cannot be null");
    }
    this.state = newState;
  }

  getCurrentStateName(): string {
    try {
      if (this.isLocked) return "🔒 Locked";
      return this.isPlaying ? "🎵 Playing" : "⚡ Ready";
    } catch (error) {
      console.error("Error getting state name:", error);
      return "❌ Error";
    }
  }

  play(): void {
    try {
      this.state.play();
    } catch (error) {
      console.error("Error during play operation:", error);
    }
  }

  lock(): void {
    try {
      this.state.lock();
    } catch (error) {
      console.error("Error during lock operation:", error);
    }
  }

  next(): void {
    try {
      this.state.next();
    } catch (error) {
      console.error("Error during next operation:", error);
    }
  }

  previous(): void {
    try {
      this.state.previous();
    } catch (error) {
      console.error("Error during previous operation:", error);
    }
  }

  startMusic(): void {
    try {
      this.isPlaying = true;
      console.log(`▶️ Playing song ${this.currentSong}`);
    } catch (error) {
      console.error("Error starting music:", error);
    }
  }

  stopMusic(): void {
    try {
      this.isPlaying = false;
      console.log("⏸️ Music stopped");
    } catch (error) {
      console.error("Error stopping music:", error);
    }
  }

  nextSong(): void {
    try {
      if (this.currentSong >= 999) {
        console.log("❌ Maximum song limit reached");
        return;
      }
      this.currentSong++;
      console.log(`⏭️ Next song: ${this.currentSong}`);
    } catch (error) {
      console.error("Error going to next song:", error);
    }
  }

  previousSong(): void {
    try {
      if (this.currentSong > 1) {
        this.currentSong--;
      }
      console.log(`⏮️ Previous song: ${this.currentSong}`);
    } catch (error) {
      console.error("Error going to previous song:", error);
    }
  }
}
