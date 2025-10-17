import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KeyboardComponent } from "./keyboard/keyboard.component";
import { PianoComponent } from './piano/piano.component';

@Component({
  selector: 'app-root',
  imports: [KeyboardComponent, PianoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

}
