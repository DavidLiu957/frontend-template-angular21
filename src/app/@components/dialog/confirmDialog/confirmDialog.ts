import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core"
import { NbButtonModule, NbCardModule, NbDialogRef, NbIconModule } from "@nebular/theme";

@Component({
  selector: 'dialog-ConfirmDialog', standalone: true,
  imports: [
    CommonModule,
    NbCardModule,
    NbButtonModule,
    NbIconModule,
  ],
  templateUrl: './confirmDialog.html'
})
export class ConfirmDialogComponent {
  @Input() dialogSize: string = '';
  @Input() title: string = '';
  @Input() content: string = '';
  @Input() subBtnName: string = '';
  @Input() mainBtnName: string = '';

  constructor(private dialogRef: NbDialogRef<ConfirmDialogComponent>) { }

  closeDialog() {
    this.dialogRef.close(false);
  }

  confirm() {
    this.dialogRef.close(true);
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
