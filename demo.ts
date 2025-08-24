// demo.ts - Interactive Console Media Player

import * as readline from 'readline';
import { MediaPlayer } from './MediaPlayer';
import { ReadyState } from './ReadyState';

class InteractiveMediaPlayer {
  private player: MediaPlayer;
  private rl: readline.Interface;

  constructor() {
    this.player = new MediaPlayer(new ReadyState(this.player));
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  start(): void {
    console.log("🎵 === Interactive Media Player ===");
    console.log("State Pattern Demo - Control the player with commands!\n");
    this.showStatus();
    this.showCommands();
    this.promptUser();
  }

  private showStatus(): void {
    const status = this.player.isPlaying ? "Playing" : "Stopped";
    const state = this.player.getCurrentStateName();
    
    console.log("📱 PLAYER STATUS:");
    console.log(`   State: ${state}`);
    console.log(`   Song: ${this.player.currentSong}`);
    console.log(`   Status: ${status}\n`);
  }

  private getStateName(): string {
    return this.player.getCurrentStateName();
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
      this.handleCommand(input.trim().toLowerCase());
    });
  }

  private handleCommand(command: string): void {
    console.log(`\n> ${command}`);
    console.log("─".repeat(40));

    switch (command) {
      case 'play':
      case 'p':
        this.player.play();
        break;
      
      case 'next':
      case 'n':
        this.player.next();
        break;
      
      case 'prev':
      case 'previous':
      case 'b':
        this.player.previous();
        break;
      
      case 'lock':
      case 'l':
        this.player.lock();
        break;
      
      case 'status':
      case 's':
        console.log("Current player status:");
        break;
      
      case 'help':
      case 'h':
        this.showCommands();
        break;
      
      case 'quit':
      case 'exit':
      case 'q':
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
  }
}

// Start the interactive player
const interactivePlayer = new InteractiveMediaPlayer();
interactivePlayer.start();