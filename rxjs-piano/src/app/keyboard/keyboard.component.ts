import { AfterViewInit, Component } from '@angular/core';
import * as SimpleKeyboard from 'simple-keyboard';

@Component({
  selector: 'keyboard',
  standalone: true,
  template: `<div class="simple-keyboard"></div>`,
  host: {
    'style': 'width: 50%;'
  }
})
export class KeyboardComponent implements AfterViewInit {

  ngAfterViewInit() {
    new SimpleKeyboard.default({
      physicalKeyboardHighlight: true,
    });
  }
}
