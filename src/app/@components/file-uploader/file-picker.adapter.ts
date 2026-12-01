import { Observable } from 'rxjs';

export enum UploadStatus {
    UPLOADED = 'UPLOADED',
    IN_PROGRESS = 'IN_PROGRESS',
    ERROR = 'ERROR',
}

export interface FilePreviewModel {
    file: File;
    fileName: string;
    uploadResponse?: unknown;
}

export interface UploadResponse {
    status: UploadStatus;
    progress?: number;
    body?: unknown;
}

export abstract class FilePickerAdapter {
    public abstract uploadFile(fileItem: FilePreviewModel): Observable<UploadResponse | null>;
    public abstract removeFile(fileItem: FilePreviewModel): Observable<unknown>;
}