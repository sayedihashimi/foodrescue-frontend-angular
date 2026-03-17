import { __decorate } from "tslib";
import { Component } from '@angular/core';
let SalesSummaryComponent = class SalesSummaryComponent {
    constructor(reportsService) {
        this.reportsService = reportsService;
        this.salesSummary = [];
        this.totalSales = 0;
    }
    ngOnInit() {
        this.getSalesSummary();
    }
    getSalesSummary() {
        this.reportsService.getSalesSummary().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.salesSummary = res.data.details;
                this.totalSales = res.data.totalSales;
            }
        });
    }
};
SalesSummaryComponent = __decorate([
    Component({
        templateUrl: 'sales-summary.component.html',
    })
], SalesSummaryComponent);
export { SalesSummaryComponent };
//# sourceMappingURL=sales-summary.component.js.map