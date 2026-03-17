import { __decorate } from "tslib";
import { Component } from '@angular/core';
let BuyerDemographicsComponent = class BuyerDemographicsComponent {
    constructor(reportsService) {
        this.reportsService = reportsService;
        this.buyerDemographics = [];
        this.totalBuyers = 0;
    }
    ngOnInit() {
        this.getBuyerDemographics();
    }
    getBuyerDemographics() {
        this.reportsService.getBuyerDemographics().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.buyerDemographics = res.data.demographics;
                this.totalBuyers = res.data.totalBuyers;
            }
        });
    }
};
BuyerDemographicsComponent = __decorate([
    Component({
        templateUrl: 'buyer-demographics.component.html',
    })
], BuyerDemographicsComponent);
export { BuyerDemographicsComponent };
//# sourceMappingURL=buyer-demographics.component.js.map