import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
//  onKeyPress(e: any) {
//     console.log(e.target.value);
//  };

//  onClick(e: MouseEvent, name: string, age: number) {
//     console.log(`Button clicked! Event: ${e}, Name: ${name}, Age: ${age}`);
//  }

// inputValue: string = '';
// dynamicValue: string = '';

// show(){
//   this.dynamicValue = this.inputValue;
// }
// counter: number = 0;
// onKeyDown(e: KeyboardEvent) {
//   if(e.key === 'ArrowUp') {
//     this.counter++;
//   } else if(e.key === 'ArrowDown') {
//     this.counter--;
//   }
// }

displayElement: boolean = false;
}
