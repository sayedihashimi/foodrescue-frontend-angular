import { __decorate } from "tslib";
import { Component } from '@angular/core';
let SellerDemographicsComponent = class SellerDemographicsComponent {
    constructor(reportsService) {
        this.reportsService = reportsService;
        this.sellerDemographics = [];
        this.totalSellers = 0;
    }
    ngOnInit() {
        this.getSellerDemographics();
    }
    getSellerDemographics() {
        this.reportsService.getSellerDemographics().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.sellerDemographics = res.data.demographics;
                this.totalSellers = res.data.totalBuyers;
            }
        });
    }
};
SellerDemographicsComponent = __decorate([
    Component({
        templateUrl: 'seller-demographics.component.html',
    })
], SellerDemographicsComponent);
export { SellerDemographicsComponent };
//# sourceMappingURL=seller-demographics.component.js.map