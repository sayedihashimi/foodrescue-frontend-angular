import { __decorate } from "tslib";
import { Component } from '@angular/core';
let SalesDetailsComponent = class SalesDetailsComponent {
    constructor(reportsService) {
        this.reportsService = reportsService;
        this.salesByLocation = [];
        this.salesByQuantity = [];
        this.salesHistory = [];
        this.priceRange = [];
    }
    ngOnInit() {
        this.getSalesByLocation();
        this.getSalesByQuantity();
        this.getSalesHistory();
        this.getProductPriceRanges();
    }
    getSalesByLocation() {
        this.reportsService.getSalesByLocation().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.salesByLocation = res.data;
            }
        });
    }
    getSalesByQuantity() {
        this.reportsService.getSalesByQuantity().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.salesByQuantity = res.data;
            }
        });
    }
    getSalesHistory() {
        this.reportsService.getSalesHistory().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.salesHistory = res.data;
            }
        });
    }
    getProductPriceRanges() {
        this.reportsService.getProductPriceRanges().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.priceRange = res.data;
            }
        });
    }
    formatDate(timestamp) {
        return new Date(timestamp).toLocaleString();
    }
};
SalesDetailsComponent = __decorate([
    Component({
        templateUrl: 'sales-details.component.html',
    })
], SalesDetailsComponent);
export { SalesDetailsComponent };
//# sourceMappingURL=sales-details.component.js.map