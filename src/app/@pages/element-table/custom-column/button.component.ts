import { Component, Input } from '@angular/core';
import { NbButtonModule, NbIconModule } from '@nebular/theme';

@Component({
  selector: 'button-column',
  standalone: true,
  imports: [NbButtonModule, NbIconModule],
  template: `
    <div class="btnCol">
      <button nbButton ghost [status]="buttonStatus" size="large">
        <nb-icon [icon]="buttonIcon"></nb-icon>
      </button>
    </div>
  `,
})
export class ButtonColumnComponent {
  @Input() buttonStatus: string = 'primary';
  @Input() buttonIcon: string = 'edit-outline';
}