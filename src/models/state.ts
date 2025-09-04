export abstract class State {
  abstract play(): void;
  abstract lock(): void;
  abstract next(): void;
  abstract previous(): void;
}
