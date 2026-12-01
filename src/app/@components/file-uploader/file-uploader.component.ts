import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NbButtonModule, NbIconModule } from '@nebular/theme';
import {
    FilePickerAdapter,
    FilePreviewModel,
    UploadResponse,
    UploadStatus,
} from './file-picker.adapter';

@Component({
    selector: 'app-file-uploader',
    standalone: true,
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [CommonModule, NbButtonModule, NbIconModule],
    templateUrl: './file-uploader.component.html',
})
export class FileUploaderComponent {
    @Input({ required: true }) public adapter!: FilePickerAdapter;
    @Input() public singleFile: boolean = true;

    public currentFile = signal<FilePreviewModel | null>(null);
    public isUploaded = signal<boolean>(false);
    public progress = signal<number>(0);

    public onFileSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files.length > 0) {
            this.processFile(input.files[0]);
        }
    }

    public onDragOver(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
    }

    public onDrop(event: DragEvent): void {
        event.preventDefault();
        event.stopPropagation();
        if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
            this.processFile(event.dataTransfer.files[0]);
        }
    }

    private processFile(file: File): void {
        const fileItem: FilePreviewModel = {
            file,
            fileName: file.name,
        };
        this.currentFile.set(fileItem);
        this.progress.set(0);

        this.adapter.uploadFile(fileItem).subscribe({
            next: (res: UploadResponse | null) => {
                if (!res) return;

                if (res.status === UploadStatus.IN_PROGRESS && res.progress !== undefined) {
                    this.progress.set(res.progress);
                } else if (res.status === UploadStatus.UPLOADED) {
                    this.progress.set(100);
                    fileItem.uploadResponse = res.body;
                    if (this.singleFile) {
                        this.isUploaded.set(true);
                    }
                } else if (res.status === UploadStatus.ERROR) {
                    this.isUploaded.set(false);
                }
            },
            error: () => {
                this.isUploaded.set(false);
                this.progress.set(0);
            },
        });
    }

    public onRemove(fileInput: HTMLInputElement): void {
        const file = this.currentFile();
        if (!file) return;

        this.adapter.removeFile(file).subscribe({
            next: () => this.resetState(fileInput),
            error: () => this.resetState(fileInput),
        });
    }

    private resetState(fileInput: HTMLInputElement): void {
        this.currentFile.set(null);
        this.isUploaded.set(false);
        this.progress.set(0);
        fileInput.value = '';
    }
}