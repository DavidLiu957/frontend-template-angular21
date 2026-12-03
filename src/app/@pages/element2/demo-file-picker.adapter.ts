import {
  HttpRequest,
  HttpClient,
  HttpEvent,
  HttpEventType,
} from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import {
  FilePickerAdapter,
  UploadResponse,
  UploadStatus,
  FilePreviewModel,
} from '@components/file-uploader/file-picker.adapter';

export class DemoFilePickerAdapter extends FilePickerAdapter {
  constructor(private http: HttpClient) {
    super();
  }

  public uploadFile(fileItem: FilePreviewModel): Observable<UploadResponse | null> {
    const form = new FormData();
    form.append('file', fileItem.file);
    // const api = 'https://ngx-awesome-uploader-2.free.beeceptor.com/upload';
    const api = 'https://httpbin.org/post';
    const req = new HttpRequest('POST', api, form, { reportProgress: true });

    return this.http.request(req).pipe(
      map((res: HttpEvent<any>): UploadResponse | null => {
        if (res.type === HttpEventType.Response) {
          return {
            body: res.body,
            status: UploadStatus.UPLOADED,
          };
        } else if (res.type === HttpEventType.UploadProgress) {
          const uploadProgress = res.total
            ? Math.round((100 * res.loaded) / res.total)
            : 0;
          return {
            status: UploadStatus.IN_PROGRESS,
            progress: uploadProgress,
          };
        }
        return null;
      }),
      catchError((er) => {
        console.log(er);
        return of({ status: UploadStatus.ERROR, body: er });
      })
    );
  }

  public removeFile(fileItem: FilePreviewModel): Observable<any> {
    const id = 50;
    console.log(fileItem);
    // const removeApi =
    //   'https://run.mocky.io/v3/dedf88ec-7ce8-429a-829b-bd2fc55352bc';
    const removeApi = 'https://httpbin.org/post';
    return this.http.post(removeApi, { id });
  }
}