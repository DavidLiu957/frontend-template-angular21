import { Component } from '@angular/core';
import { NbToggleModule } from '@nebular/theme';

@Component({
  selector: 'toggle-column',
  standalone: true,
  imports: [NbToggleModule],
  template: `
    <nb-toggle></nb-toggle>
  `,
})

export class ToggleColumnComponent {
}

