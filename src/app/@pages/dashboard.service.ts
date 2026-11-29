import { Injectable } from '@angular/core';
// import { ApiDashboardService } from '@api/services/api-dashboard.service';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    constructor(
        // private apiDashboardService: ApiDashboardService,
    ) { }

    // getBasicMenuForUser(username: string): Observable<Object> {
    //     return this.apiDashboardService.getBasicMenuForUser(username);
    // }

}