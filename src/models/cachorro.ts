// src/models/Cachorro.ts
import { Animal } from './animals';

export class Cachorro extends Animal {
  emitirSom(): string {
    return 'Au au!';
  }

  correr() {
    return `${this.getNome()} está correndo!`;
  }
}