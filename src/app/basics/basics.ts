import { Component, computed, effect, signal, untracked } from '@angular/core';
import { Button, ButtonModule } from 'primeng/button';
import { InputNumberInputEvent, InputNumberModule } from 'primeng/inputnumber';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-basics',
  imports: [ButtonModule, InputNumberModule, CardModule],
  templateUrl: './basics.html',
  styleUrl: './basics.css',
})
export class Basics {
  constructor() {
    effect(() => {
      //console.log(`First sum is ${this.sum()} second sum is: ${untracked(this.sum2)}`);
    });
  }
  countA = signal(0);
  countB = signal(0);
  countC = signal(0);
  countD = signal(0);
  sum = computed(() => this.countA() + this.countB());
  product = computed(() => this.countA() * this.countB());
  division = computed(() => this.countA() / this.countB());
  sum2 = computed(() => this.countC() + this.countD());
  product2 = computed(() => this.countC() * this.countD());
  division2 = computed(() => this.countC() / this.countD());
  showA = signal(false);

  conditional = computed(() => {
    if (this.showA()) {
      console.log('reading A');
      return this.countA();
    }
    return 0;
  });
  totalSum = computed(() => {
    let first = this.sum();
    let second = this.sum2();
    if (first > 0 && second > 3) return first + second;
    else return null;
  });
  incrementCountA() {
    this.countA.update((x) => x + 1);
  }
  decrementCountA() {
    this.countA.update((x) => x - 1);
  }
  setCountA($event: InputNumberInputEvent) {
    let newValue = $event.value ?? 0;
    this.countA.set(newValue);
  }
  incrementCountB() {
    this.countB.update((x) => x + 1);
  }
  decrementCountB() {
    this.countB.update((x) => x - 1);
  }
  setCountB($event: InputNumberInputEvent) {
    let newValue = $event.value ?? 0;
    this.countB.set(newValue);
  }
  incrementCountC() {
    this.countC.update((x) => x + 1);
  }
  decrementCountC() {
    this.countC.update((x) => x - 1);
  }
  setCountC($event: InputNumberInputEvent) {
    let newValue = $event.value ?? 0;
    this.countC.set(newValue);
  }
  incrementCountD() {
    this.countD.update((x) => x + 1);
  }
  decrementCountD() {
    this.countD.update((x) => x - 1);
  }
  setCountD($event: InputNumberInputEvent) {
    let newValue = $event.value ?? 0;
    this.countD.set(newValue);
  }
  expensive = computed(() => {
    //console.log('expensive calculation running');
    return this.countA() * 100;
  });
  check() {
    let aa = this.countA();
    debugger;
  }
}
