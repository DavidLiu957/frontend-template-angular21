import { Component, ElementRef, HostBinding, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { ClassicEditor, Bold, Essentials, Italic, Paragraph, Undo } from 'ckeditor5';
// import { FilePickerModule } from 'ngx-awesome-uploader';
import { FileUploaderComponent } from '@components/file-uploader/file-uploader.component';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import {
  NbAccordionModule,
  NbAutocompleteModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbDatepickerModule,
  NbDialogModule,
  NbDialogService,
  NbGlobalPhysicalPosition,
  NbIconConfig,
  NbIconModule,
  NbInputModule,
  NbListModule,
  NbRadioModule,
  NbSelectModule,
  NbTabsetModule,
  NbTagModule,
  NbToastrConfig,
  NbToastrModule,
  NbToastrService,
} from '@nebular/theme';
import { DemoFilePickerAdapter } from './demo-file-picker.adapter';
import { TextDialogComponent } from '@components/dialog/textDialog/textDialog';
import { ConfirmDialogComponent } from '@components/dialog/confirmDialog/confirmDialog';
import { StatusDialogComponent } from '@components/dialog/statusDialog/statusDialog';

@Component({
  selector: 'app-page-element',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CKEditorModule,
    NbAccordionModule,
    NbAutocompleteModule,
    NbButtonModule,
    NbCardModule,
    NbCheckboxModule,
    NbDatepickerModule,
    NbDialogModule,
    NbEvaIconsModule,
    NbIconModule,
    NbInputModule,
    NbListModule,
    NbRadioModule,
    NbSelectModule,
    NbTabsetModule,
    NbTagModule,
    NbToastrModule,
    FileUploaderComponent,
  ],
  templateUrl: './element.component.html',
  styleUrls: ['./element.component.scss'],
})
export class ElementComponent implements OnInit {
  private readonly dialogService = inject(NbDialogService);
  private readonly toastrService = inject(NbToastrService);
  private readonly http = inject(HttpClient);

  public Editor = ClassicEditor;
  public config = {
    licenseKey: 'GPL',
    plugins: [Essentials, Paragraph, Bold, Italic, Undo],
    toolbar: ['undo', 'redo', '|', 'bold', 'italic'],
  };
  public isOpen = true;
  public isOpen2 = false;
  public isShowSubItem = false;
  public isShowListItem = false;
  public isShowListItem2 = false;
  public showPassword = false;
  public selected = '1';
  public selectedItem = '0';
  public toggleBtnStatus: string = 'info';
  public adapter = new DemoFilePickerAdapter(this.http);
  public mongoDB = "{variables: {$elemMatch: {key:’產品持有數’, value: {$gte: 3}}}}";

  @ViewChild('autoInput') txnInput!: ElementRef<HTMLInputElement>;

  private index: number = 0;

  @HostBinding('class')
  public classes = 'example-items-rows';

  public positions = NbGlobalPhysicalPosition;

  public ngOnInit(): void { }

  public getInputType(): string {
    if (this.showPassword) {
      return 'text';
    }
    return 'password';
  }

  public showToast(position: any, status: any, toastTitle: any, iconName: any): void {
    const iconConfig: NbIconConfig = { icon: iconName, pack: 'eva' };
    this.index += 1;
    const config: Partial<NbToastrConfig> = { position, status, icon: iconConfig };

    this.toastrService.show(`訊息文字訊息文字訊息文字訊息文字`, toastTitle + `${this.index}`, config);
  }

  public openTextSmallDialog(): void {
    this.dialogService.open(TextDialogComponent, {
      context: {
        dialogSize: 'small',
        title: 'Dialog標題',
        content: '文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容',
        btnName: '關 閉',
      },
    });
  }

  public openTextMeduimDialog(): void {
    this.dialogService.open(TextDialogComponent, {
      context: {
        dialogSize: 'meduim',
        title: 'Dialog標題',
        content: '文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容',
        btnName: '關 閉',
      },
    });
  }

  public openTextLargeDialog(): void {
    this.dialogService.open(TextDialogComponent, {
      context: {
        dialogSize: 'large',
        title: 'Dialog標題',
        content: '文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容',
        btnName: '確認',
      },
    });
  }

  public openConfirmDialog(): void {
    this.dialogService.open(ConfirmDialogComponent, {
      context: {
        dialogSize: 'small',
        title: 'Dialog標題',
        content: '文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容文字內容',
        subBtnName: '取 消',
        mainBtnName: '確 認',
      },
    });
  }

  public openSuccessDialog(): void {
    this.dialogService.open(StatusDialogComponent, {
      context: {
        isSuccess: true,
        title: '執行成功',
      },
    });
  }

  public openFailDialog(): void {
    this.dialogService.open(StatusDialogComponent, {
      context: {
        isSuccess: false,
        title: '執行失敗',
      },
    });
  }
}