import { Component, inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { ClassicEditor, Essentials, Bold, Italic, Underline, Paragraph, Heading, List, Link, Undo, } from 'ckeditor5';
import {
  NbAccordionModule,
  NbAutocompleteModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbDatepickerModule,
  NbIconModule,
  NbInputModule,
  NbRadioModule,
  NbSelectModule,
  NbTabsetModule,
  NbTagComponent,
  NbTagInputAddEvent,
  NbTagModule,
  NbTimepickerModule,
  NbToggleModule,
} from '@nebular/theme';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { DemoFilePickerAdapter } from './demo-file-picker.adapter';
import { NbDateFnsDateModule } from '@nebular/date-fns';

@Component({
  selector: 'app-page-element2',
  standalone: true,
  imports: [
    CommonModule,
    NbButtonModule,
    NbCardModule,
    NbInputModule,
    NbTabsetModule,
    NbEvaIconsModule,
    NbIconModule,
    NbSelectModule,
    NbTimepickerModule,
    NbDatepickerModule,
    NbRadioModule,
    NbCheckboxModule,
    CKEditorModule,
    NbTagModule,
    NbAutocompleteModule,
    NbAccordionModule,
    NbToggleModule,
    NbDateFnsDateModule,
  ],
  templateUrl: './element2.component.html',
  styleUrls: ['./element2.component.scss'],
})
export class Element2Component implements OnInit {
  private http = inject(HttpClient);

  selectedValue: string = 'date';
  dates: { value: string }[] = [];
  weeks = ['一', '二', '三', '四', '五', '六', '日'];
  hours: { value: string }[] = [];
  minutes: { value: string }[] = [];
  tags: Set<string> = new Set();

  public editor = ClassicEditor;
  public editorConfig = {
    licenseKey: 'GPL',
    plugins: [
      Essentials,
      Bold,
      Italic,
      Underline,
      Paragraph,
      Heading,
      List,
      Link,
      Undo,
    ],
    toolbar: [
      'undo',
      'redo',
      '|',
      'heading',
      '|',
      'bold',
      'italic',
      'underline',
      '|',
      'bulletedList',
      'numberedList',
      'link',
    ],
  };

  @ViewChild('autoInput') txnInput!: ElementRef<HTMLInputElement>;
  options: string[] = [];
  filteredOptions$: Observable<string[]> = of([]);

  adapter = new DemoFilePickerAdapter(this.http);

  // 密碼欄位設定
  showPassword = false;
  // 下拉式選單自動帶入值
  selected = '1';

  public ngOnInit(): void {
    this.options = ['Option 1', 'Option 2', 'Option 3'];
    this.filteredOptions$ = of(this.options);
  }

  private filter(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.options.filter((optionValue) =>
      optionValue.toLowerCase().includes(filterValue)
    );
  }

  getFilteredOptions(value: string): Observable<string[]> {
    return of(value).pipe(
      map((filterString: string) => this.filter(filterString))
    );
  }

  onChange(): void {
    this.filteredOptions$ = this.getFilteredOptions(
      this.txnInput.nativeElement.value
    );
  }

  onSelectionChange($event: any): void {
    this.filteredOptions$ = this.getFilteredOptions($event);
    this.tags.add($event);
  }

  getInputType(): string {
    if (this.showPassword) {
      return 'text';
    }
    return 'password';
  }

  toggleShowPassword(): void {
    this.showPassword = !this.showPassword;
  }

  onRadioChange(value: string): void {
    this.selectedValue = value;
  }

  removeTag(tagToRemove: NbTagComponent): void {
    this.tags.delete(tagToRemove.text);
  }

  addTag({ value, input }: NbTagInputAddEvent): void {
    if (value) {
      this.tags.add(value);
    }
    input.nativeElement.value = '';
  }
}