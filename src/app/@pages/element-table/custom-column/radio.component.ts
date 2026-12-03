import { Component } from '@angular/core';
import { NbRadioModule } from '@nebular/theme';

@Component({
  selector: 'radio-column',
  standalone: true,
  imports: [NbRadioModule],
  template: `
    <nb-radio status="info"></nb-radio>
  `,
})
export class RadioColumnComponent {}