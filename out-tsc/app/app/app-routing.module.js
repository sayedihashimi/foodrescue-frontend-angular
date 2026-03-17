import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DefaultLayoutComponent } from './containers';
import { LoginComponent } from './views/pages/login/login.component';
const routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
    },
    {
        path: '',
        component: DefaultLayoutComponent,
        data: {
            title: 'Home',
        },
        children: [
            {
                path: 'dashboard',
                loadChildren: () => import('./views/dashboard/dashboard.module').then((m) => m.DashboardModule),
            },
            {
                path: 'donations',
                loadChildren: () => import('./views/donations/donations.module').then((m) => m.DonationsModule),
            },
            {
                path: 'reports',
                loadChildren: () => import('./views/reports/reports.module').then((m) => m.ReportsModule),
            },
            {
                path: 'pages',
                loadChildren: () => import('./views/pages/pages.module').then((m) => m.PagesModule),
            },
        ],
    },
    {
        path: 'login',
        component: LoginComponent,
        data: {
            title: 'Login Page',
        },
    },
    { path: '**', redirectTo: 'login' },
];
let AppRoutingModule = class AppRoutingModule {
};
AppRoutingModule = __decorate([
    NgModule({
        imports: [
            RouterModule.forRoot(routes, {
                scrollPositionRestoration: 'top',
                anchorScrolling: 'enabled',
                initialNavigation: 'enabledBlocking',
                // relativeLinkResolution: 'legacy'
            }),
        ],
        exports: [RouterModule],
    })
], AppRoutingModule);
export { AppRoutingModule };
//# sourceMappingURL=app-routing.module.js.map