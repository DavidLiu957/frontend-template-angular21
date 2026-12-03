import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbIconModule } from '@nebular/theme';

@Component({
  selector: 'status-column',
  standalone: true,
  imports: [CommonModule, NbIconModule],
  template: `
    <nb-icon status="primary" icon="checkmark-square-2" *ngIf="status"></nb-icon>
  `,
})
export class StatusColumnComponent implements OnInit {
  status: boolean = false;
  @Input() value: any;
  @Input() rowData: any;

  ngOnInit(): void {
    this.status = !!this.value;
  }
}