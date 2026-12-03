import { Component, Input, OnInit } from '@angular/core';
import { NbCheckboxModule } from '@nebular/theme';

@Component({
  selector: 'checkbox-column',
  standalone: true,
  imports: [NbCheckboxModule],
  template: `
    <nb-checkbox status="info" [checked]="isChecked"></nb-checkbox>
  `,
})
export class CheckboxColumnComponent implements OnInit {
  @Input() isChecked: boolean = false;
  @Input() value: any;
  @Input() rowData: any;

  ngOnInit(): void {
    this.isChecked = !!this.value;
  }
}