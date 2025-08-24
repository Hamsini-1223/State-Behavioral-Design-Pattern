# Media Player State Pattern

A TypeScript implementation of the State Design Pattern using a console-based media player.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-16.0+-green.svg)](https://nodejs.org/)
[![Author](https://img.shields.io/badge/Built%20by-Ms%20Hamsini%20S-purple.svg)](#author)

## Overview

The State Design Pattern allows an object to change its behavior when its internal state changes. This project demonstrates the pattern with a media player that behaves differently based on its current state.

### Key Concept

Same buttons produce different behaviors depending on the player's state:

| State       | Play Button | Next Button | Lock Button |
| ----------- | ----------- | ----------- | ----------- |
| **Ready**   | Start music | Next song   | Lock player |
| **Playing** | Pause music | Skip song   | Lock player |
| **Locked**  | Show error  | Show error  | Unlock      |

## Project Structure

```
├── State.ts              # Abstract state interface
├── MediaPlayer.ts        # Context class
├── ReadyState.ts         # Ready state implementation
├── PlayingState.ts       # Playing state implementation
├── LockedState.ts        # Locked state implementation
├── demo.ts               # Interactive console demo
├── simple-demo.ts        # Non-interactive demo
├── package.json          # Project configuration
└── tsconfig.json         # TypeScript configuration
```

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd media-player-state-pattern

# Install dependencies
npm install
```

## Usage

### Interactive Demo

```bash
npm run interactive
```

This starts an interactive console where you can control the media player:

```
Enter command: play
▶️ Playing song 1
Player is playing

Enter command: lock
🔒 Player locked

Enter command: play
❌ Can't play - player is locked
```

### Simple Demo

```bash
npm run demo
```

Runs an automated demonstration showing all state transitions.

### Available Commands

- `play` - Play/pause music
- `next` - Next song
- `prev` - Previous song
- `lock` - Lock/unlock player
- `help` - Show all commands
- `quit` - Exit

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
📱 PLAYER STATUS:
   State: 🔒 Locked
   Song: 1
   Status: Playing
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

✅ Demo complete! Run 'npm run interactive' for hands-on experience.
```

## Architecture

### Components

1. **State** - Abstract base class defining the interface
2. **MediaPlayer** - Context that maintains current state and delegates behavior
3. **ConcreteStates** - Ready, Playing, and Locked state implementations

### Class Relationships

```
MediaPlayer ◆──→ State
                  ▲
                  │
    ┌─────────────┼─────────────┐
    │             │             │
ReadyState   PlayingState   LockedState
```

### Code Example

```typescript
// Create player in Ready state
const player = new MediaPlayer(new ReadyState(player));

// Same method, different behavior
player.play(); // Ready: starts music → Playing state
player.play(); // Playing: pauses music → Ready state
player.lock(); // Any state: locks → Locked state
player.play(); // Locked: shows error, stays locked
```

## Benefits

- **Eliminates conditional complexity** - No large if/else statements
- **Easy to extend** - Add new states without modifying existing code
- **Clean separation** - Each state handles its own behavior
- **Maintainable** - State-specific logic is isolated

## When to Use

- Objects that behave differently based on internal state
- Complex conditional logic based on state variables
- Need to add new states frequently
- Want to eliminate large switch/case statements

## Development

```bash
npm run build    # Compile TypeScript
npm start        # Run compiled JavaScript
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Author

Built by **Ms Hamsini S**

## Further Reading

- [State Pattern - Wikipedia](https://en.wikipedia.org/wiki/State_pattern)
- [Design Patterns Book](https://www.amazon.com/Design-Patterns-Elements-Reusable-Object-Oriented/dp/0201633612)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
