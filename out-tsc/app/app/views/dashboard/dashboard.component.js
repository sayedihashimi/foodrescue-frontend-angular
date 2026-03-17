import { __decorate } from "tslib";
import { Component } from '@angular/core';
let DashboardComponent = class DashboardComponent {
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
        this.topProducts = [];
        this.topSellers = [];
    }
    ngOnInit() {
        this.dashboardService.getDashboardData().subscribe((res) => {
            // console.log(res);
            if (res.status.toLowerCase() == 'ok') {
                this.donationSummary = res.data;
            }
        });
    }
};
DashboardComponent = __decorate([
    Component({
        templateUrl: 'dashboard.component.html',
        styleUrls: ['dashboard.component.scss'],
    })
], DashboardComponent);
export { DashboardComponent };
//# sourceMappingURL=dashboard.component.js.map