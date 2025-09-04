# Media Player State Pattern

A TypeScript implementation of the State Design Pattern using a console-based media player.

## Overview

The State Design Pattern allows an object to change its behavior when its internal state changes. This project demonstrates the pattern with a media player that behaves differently based on its current state.

## Key Concept

Same buttons produce different behaviors depending on the player's state:

| State       | Play Button | Next Button | Lock Button |
| ----------- | ----------- | ----------- | ----------- |
| **Ready**   | Start music | Next song   | Lock player |
| **Playing** | Pause music | Skip song   | Lock player |
| **Locked**  | Show error  | Show error  | Unlock      |

## Project Structure

```
├── src/
│   ├── models/
│   │   ├── state.ts
│   │   ├── mediaPlayer.ts
│   │   ├── readyState.ts
│   │   ├── playingState.ts
│   │   └── lockedState.ts
│   ├── demo.ts
│   └── simpleDemo.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

```bash
npm install
```

## Usage

### Interactive Demo

```bash
npm run interactive
```

### Simple Demo

```bash
npm run demo
```

### Available Commands

- `play` - Play/pause music
- `next` - Next song
- `prev` - Previous song
- `lock` - Lock/unlock player
- `help` - Show all commands
- `quit` - Exit

## Architecture

### Components

1. **State** - Abstract base class defining the interface
2. **MediaPlayer** - Context that maintains current state and delegates behavior
3. **ConcreteStates** - Ready, Playing, and Locked state implementations

## How It Works

The State Pattern eliminates complex conditional statements by delegating behavior to state objects. Each state implements the same interface but provides different behavior for each method.

### State Interface

```typescript
export abstract class State {
  abstract play(): void;
  abstract lock(): void;
  abstract next(): void;
  abstract previous(): void;
}
```

### Context Class (MediaPlayer)

The MediaPlayer maintains a reference to the current state and delegates all operations to it:

```typescript
export class MediaPlayer {
  private state: State;

  play(): void {
    this.state.play(); // Delegates to current state
  }

  setState(newState: State): void {
    this.state = newState; // Changes behavior by changing state
  }
}
```

### State Implementations

Each state provides different behavior for the same methods:

```typescript
// ReadyState: When player is ready to play
play(): void {
  this.player.startMusic();
  this.player.setState(new PlayingState(this.player));
}

// PlayingState: When music is playing
play(): void {
  this.player.stopMusic();
  this.player.setState(new ReadyState(this.player));
}

// LockedState: When player is locked
play(): void {
  console.log("❌ Can't play - player is locked");
}
```

### Usage Example

```typescript
let player = new MediaPlayer(new ReadyState(null));
player.setState(new ReadyState(player));

player.play(); // Ready: starts music → Playing state
player.play(); // Playing: pauses music → Ready state
player.lock(); // Any state: locks → Locked state
player.play(); // Locked: shows error, stays locked
```

## Sample Output

### Interactive Demo Output

```
🎵 === Interactive Media Player ===
State Pattern Demo - Control the player with commands!

📱 PLAYER STATUS:
   State: ⚡ Ready
   Song: 1
   Status: Stopped

🎮 COMMANDS:
   play     - Play/Pause music
   next     - Next song
   prev     - Previous song
   lock     - Lock/Unlock player
   status   - Show current status
   help     - Show commands
   quit     - Exit player

🎵 Enter command: play

> play
────────────────────────────────────────
⚡ Player ready
▶️ Playing song 1
🎵 Player is playing
────────────────────────────────────────
📱 PLAYER STATUS:
   State: 🎵 Playing
   Song: 1
   Status: Playing

🎵 Enter command: lock

> lock
────────────────────────────────────────
🔒 Player locked
────────────────────────────────────────
📱 PLAYER STATUS:
   State: 🔒 Locked
   Song: 1
   Status: Playing

🎵 Enter command: play

> play
────────────────────────────────────────
❌ Can't play - player is locked
────────────────────────────────────────
```

### Simple Demo Output

```
🎵 === Media Player State Pattern Demo ===

1. Starting in Ready state:
📱 Status: ⚡ Ready | Song: 1

⏭️ Next song: 2
⏮️ Previous song: 1
📱 Status: ⚡ Ready | Song: 1

2. Press play to start music:
⚡ Player ready
▶️ Playing song 1
🎵 Player is playing
📱 Status: 🎵 Playing | Song: 1

3. In Playing state - same buttons, different behavior:
⏭️ Next song: 2
⏮️ Previous song: 1
📱 Status: 🎵 Playing | Song: 1

4. Press play again to pause:
⏸️ Music stopped
⚡ Player ready
📱 Status: ⚡ Ready | Song: 1

5. Lock the player:
🔒 Player locked
📱 Status: 🔒 Locked | Song: 1

6. Try buttons while locked:
❌ Can't play - player is locked
❌ Can't skip - player is locked
📱 Status: 🔒 Locked | Song: 1

7. Unlock the player:
⚡ Player ready
📱 Status: ⚡ Ready | Song: 1

✅ Demo complete!
```

## Benefits

- Eliminates conditional complexity
- Easy to extend with new states
- Clean separation of concerns
- Maintainable code structure

## Development

```bash
npm run build    # Compile TypeScript
npm start        # Run compiled JavaScript
```

## Built By

Ms Hamsini S
