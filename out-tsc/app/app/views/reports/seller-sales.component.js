import { __decorate } from "tslib";
import { Component } from '@angular/core';
let SellerSalesComponent = class SellerSalesComponent {
    constructor(reportsService) {
        this.reportsService = reportsService;
        this.salesBySeller = [];
        this.totalSales = 0;
    }
    ngOnInit() {
        this.getSalesBySeller();
    }
    getSalesBySeller() {
        this.reportsService.getSalesBySeller().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.salesBySeller = res.data.details;
                this.totalSales = res.data.totalSales;
            }
        });
    }
};
SellerSalesComponent = __decorate([
    Component({
        templateUrl: 'seller-sales.component.html',
    })
], SellerSalesComponent);
export { SellerSalesComponent };
//# sourceMappingURL=seller-sales.component.js.map