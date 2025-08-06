// src/models/hamster.ts
import { Animal } from './animals';

export class Hamster extends Animal {
  emitirSom(): string {
    return 'ric-ric!';
  }

  comerSemente() {
    return `${this.getNome()} Humm...Estou de barriga cheia!`;
  }
}
