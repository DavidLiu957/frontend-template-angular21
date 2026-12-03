import { AfterViewInit, ChangeDetectorRef, Component, DestroyRef, inject, OnInit, ViewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Event, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { NbMenuComponent, NbMenuItem, NbMenuModule } from '@nebular/theme';
import { finalize } from 'rxjs/operators';
import { DashboardService } from './dashboard.service';
import { LoadingService } from '@common/services/loading.service';
// import { SetDeleteCookiesService } from '@common/services/set-delete-cookies.service';
import { LayoutComponent } from '@theme/layout/layout.component';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [
        RouterOutlet,
        NbMenuModule,
        LayoutComponent,
    ],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit, AfterViewInit {
    private readonly destroyRef = inject(DestroyRef);
    private cdr = inject(ChangeDetectorRef);

    private initMenuItems(items: NbMenuItem[]): NbMenuItem[] {
        return items.map((item) => ({
            ...item,
            selected: item.selected ?? false,
            children: item.children ? this.initMenuItems(item.children) : undefined,
        }));
    }

    public basicMenu: NbMenuItem[] = this.initMenuItems([
        {
            title: '首頁儀表板',
            icon: 'home-outline',
            link: '/pages/dashboard',
            home: true, // 設為預設首頁
        },
        {
            title: 'DEMO樣式',
            icon: 'settings-2-outline',
            expanded: false, // 預設是否展開子選單
            children: [
                {
                    title: 'DEMO1',
                    link: '/pages/element',
                },
                {
                    title: 'DEMO2',
                    link: '/pages/element2',
                },
                {
                    title: 'DEMO-TABLE',
                    link: '/pages/element-table',
                }
            ],
        },
        {
            title: '功能選單',
            group: true, // 設為群組標題（不可點擊）
        },
        {
            title: '系統管理',
            icon: 'settings-2-outline',
            expanded: false, // 預設是否展開子選單
            children: [
                {
                    title: '使用者列表',
                    link: '/pages/users',
                },
                {
                    title: '權限設定',
                    link: '/pages/roles',
                },
            ],
        },
        {
            title: '外部連結',
            icon: 'external-link-outline',
            url: 'https://github.io',
            target: '_blank',
        },
    ]);

    @ViewChild('menuEl', { static: true }) menuEl!: NbMenuComponent;

    constructor(
        private router: Router,
        private loadingService: LoadingService,
        private dashboardService: DashboardService,
        // private setDeleteCookiesService: SetDeleteCookiesService,
    ) {
        /**
         * 處理 menu 導向的粗線條
         */
        this.router.events
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((event: Event) => {
                if (event instanceof NavigationStart) {
                    if (this.menuEl && this.menuEl.items) {
                        for (let i = 0; i < this.menuEl.items.length; i++) {
                            const menuItem = this.menuEl.items[i];
                            if (menuItem.children && menuItem.children.length > 0) {
                                for (let index = 0; index < menuItem.children.length; index++) {
                                    const subMenuLink = menuItem.children[index].link;
                                    if (subMenuLink && event.url.includes(subMenuLink)) {
                                        menuItem.expanded = true;
                                        menuItem.children[index].selected = true;
                                    } else {
                                        menuItem.children[index].selected = false;
                                    }
                                }
                            } else {
                                const menuLink = menuItem.link;
                                if (menuLink && event.url.startsWith(menuLink)) {
                                    menuItem.selected = true;
                                } else {
                                    menuItem.selected = false;
                                }
                            }
                        }
                    }
                }
            });
    }

    public async ngOnInit(): Promise<void> {
        // if (this.isEmptyData(this.setDeleteCookiesService.getCookiesMenu())) {
        //     this.initMenu();
        // } else {
        //     await this.setMenu(this.setDeleteCookiesService.getCookiesMenu());
        // }
    }

    ngAfterViewInit(): void {
        // 讓 Nebular Menu 的 active 狀態在初始化週期內完成同步，消除 NG0100
        this.cdr.detectChanges();
    }

    public initMenu(): void {
        this.loadingService.open();
        // this.dashboardService
        //     .getBasicMenuForUser(this.setDeleteCookiesService.getUsername())
        //     .pipe(finalize(() => this.loadingService.close()))
        //     .subscribe({
        //         next: async (res: any) => {
        //             if (res && res.status) {
        //                 await this.setMenu(res.response.menu);
        //                 this.setDeleteCookiesService.setCookiesMenu(this.basicMenu);
        //                 this.router.navigate([this.basicMenu[0].link]);
        //             } else {
        //                 this.router.navigate(['pages/no-auth']);
        //             }
        //         },
        //         error: (err: unknown) => console.log('%c ^s', 'color:red', '', err),
        //     });
        this.loadingService.close();
    }

    public setMenu(menu: any): Promise<void> {
        return new Promise<void>((resolve) => {
            if (this.isEmptyData(menu)) {
                this.basicMenu = [];
            } else {
                this.basicMenu = this.initMenuItems(menu);
            }
            resolve();
        });
    }

    public isEmptyData(data: any): boolean {
        return data === undefined || data == null || data.length === 0;
    }
}