import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core"
import { NbButtonModule, NbCardModule, NbDialogRef, NbIconModule } from "@nebular/theme";

@Component({
  selector: 'dialog-TextDialog', standalone: true,
  imports: [
    CommonModule,
    NbCardModule,
    NbButtonModule,
    NbIconModule,
  ],
  templateUrl: './textDialog.html'
})
export class TextDialogComponent {
  @Input() dialogSize: string = '';
  @Input() title: string = '';
  @Input() content: string = '';
  @Input() btnName: string = '';

  constructor(private dialogRef: NbDialogRef<TextDialogComponent>) { }

  closeDialog() {
    this.dialogRef.close();
  }
}
