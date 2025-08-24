// State.ts - Abstract base class for all player states

export abstract class State {
  abstract play(): void;
  abstract lock(): void;
  abstract next(): void;
  abstract previous(): void;
}
