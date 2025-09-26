import CryptoJS from 'crypto-js';

export class DeterministicRNG {
  private state: number;

  constructor(seed: string) {
    // Let H = SHA-256(seed). Take the lower 32 bits as uint32 S.
    const hash = CryptoJS.SHA256(seed).toString();
    const lower32Bits = hash.slice(-8); // Last 8 hex chars = 32 bits
    this.state = parseInt(lower32Bits, 16);
  }

  // Xorshift32: S ^= S << 13; S ^= S >> 17; S ^= S << 5; Return S.
  private xorshift32(): number {
    this.state ^= this.state << 13;
    this.state ^= this.state >>> 17; // Use unsigned right shift
    this.state ^= this.state << 5;
    
    // Ensure we stay within 32-bit unsigned range
    this.state = this.state >>> 0;
    return this.state;
  }

  // rng() -> (xorshift32() & 0xffffffff) / 4294967296
  random(): number {
    const value = this.xorshift32() & 0xffffffff;
    return value / 4294967296;
  }

  // Use rng() to index into arrays
  choice<T>(array: T[]): T {
    const index = Math.floor(this.random() * array.length);
    return array[index];
  }

  // For k unique picks, shuffle via Fisher–Yates with rng()
  choiceMultiple<T>(array: T[], count: number): T[] {
    if (count >= array.length) return [...array];
    
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(this.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    return shuffled.slice(0, count);
  }

  // Random integer between min and max (inclusive)
  randomInt(min: number, max: number): number {
    return Math.floor(this.random() * (max - min + 1)) + min;
  }

  // Get current state for debugging
  getState(): number {
    return this.state;
  }
}
