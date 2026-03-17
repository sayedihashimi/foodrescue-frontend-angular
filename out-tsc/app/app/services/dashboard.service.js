import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { FOOD_RESCUE_BACKEND, } from '../shared/constants/urls';
let DashboardService = class DashboardService {
    constructor(http) {
        this.http = http;
    }
    getDashboardData() {
        return this.http.get(FOOD_RESCUE_BACKEND + '/donation/summary?organizationId=237A6740-8F8F-4602-A4E6-B00D584F7885');
    }
};
DashboardService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], DashboardService);
export { DashboardService };
//# sourceMappingURL=dashboard.service.js.map