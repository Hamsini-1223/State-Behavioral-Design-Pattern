import * as readline from "readline";
import { MediaPlayer } from "./models/mediaPlayer";
import { ReadyState } from "./models/readyState";

class InteractiveMediaPlayer {
  private player: MediaPlayer;
  private rl: readline.Interface;

  constructor() {
    try {
      this.player = new MediaPlayer(new ReadyState(null as any));
      this.player.setState(new ReadyState(this.player));
      this.rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
      });
    } catch (error) {
      console.error("Error initializing media player:", error);
      process.exit(1);
    }
  }

  start(): void {
    try {
      console.log("🎵 === Interactive Media Player ===");
      console.log("State Pattern Demo - Control the player with commands!\n");
      this.showStatus();
      this.showCommands();
      this.promptUser();
    } catch (error) {
      console.error("Error starting application:", error);
    }
  }

  private showStatus(): void {
    try {
      const status = this.player.isPlaying ? "Playing" : "Stopped";
      const state = this.player.getCurrentStateName();

      console.log("📱 PLAYER STATUS:");
      console.log(`   State: ${state}`);
      console.log(`   Song: ${this.player.currentSong}`);
      console.log(`   Status: ${status}\n`);
    } catch (error) {
      console.error("Error showing status:", error);
    }
  }

  private showCommands(): void {
    console.log("🎮 COMMANDS:");
    console.log("   play     - Play/Pause music");
    console.log("   next     - Next song");
    console.log("   prev     - Previous song");
    console.log("   lock     - Lock/Unlock player");
    console.log("   status   - Show current status");
    console.log("   help     - Show commands");
    console.log("   quit     - Exit player\n");
  }

  private promptUser(): void {
    this.rl.question("🎵 Enter command: ", (input) => {
      try {
        if (input !== undefined && input !== null) {
          this.handleCommand(input.trim().toLowerCase());
        } else {
          console.log("❌ Invalid input");
          this.promptUser();
        }
      } catch (error) {
        console.error("Error processing input:", error);
        this.promptUser();
      }
    });
  }

  private handleCommand(command: string): void {
    try {
      if (!command) {
        console.log("❌ Empty command");
        this.showCommands();
        this.promptUser();
        return;
      }

      console.log(`\n> ${command}`);
      console.log("─".repeat(40));

      switch (command) {
        case "play":
        case "p":
          this.player.play();
          break;

        case "next":
        case "n":
          this.player.next();
          break;

        case "prev":
        case "previous":
        case "b":
          this.player.previous();
          break;

        case "lock":
        case "l":
          this.player.lock();
          break;

        case "status":
        case "s":
          console.log("Current player status:");
          break;

        case "help":
        case "h":
          this.showCommands();
          break;

        case "quit":
        case "exit":
        case "q":
          console.log("👋 Thanks for using the Media Player!");
          this.rl.close();
          return;

        default:
          console.log(`❌ Unknown command: ${command}`);
          console.log("Type 'help' to see available commands");
      }

      console.log("─".repeat(40));
      this.showStatus();
      this.promptUser();
    } catch (error) {
      console.error("Error handling command:", error);
      this.promptUser();
    }
  }
}

try {
  const interactivePlayer = new InteractiveMediaPlayer();
  interactivePlayer.start();
} catch (error) {
  console.error("Fatal error:", error);
  process.exit(1);
}
