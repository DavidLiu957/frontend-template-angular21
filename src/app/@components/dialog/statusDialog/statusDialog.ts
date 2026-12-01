import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core"
import { NbButtonModule, NbCardModule, NbDialogRef, NbIconModule } from "@nebular/theme";

@Component({
  selector: 'dialog-StatusDialog',standalone: true,
  imports: [
    CommonModule,
    NbCardModule,
    NbButtonModule,
    NbIconModule,
  ],
  templateUrl: './statusDialog.html',
})
export class StatusDialogComponent {
  @Input() isSuccess: boolean = false;
  @Input() title: string = '';

  constructor(private dialogRef: NbDialogRef<StatusDialogComponent>) { }

  closeDialog() {
    this.dialogRef.close();
  }
}
