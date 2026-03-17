import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
let ReportsService = class ReportsService {
    constructor(http) {
        this.http = http;
        this.URL = 'http://170.64.156.57:8001/api';
    }
    getSalesSummary() {
        return this.http.get(this.URL + '/sales/summary');
    }
    getSalesByLocation() {
        return this.http.get(this.URL + '/sales/location');
    }
    getSalesByQuantity() {
        return this.http.get(this.URL + '/sales/quantity');
    }
    getSalesBySeller() {
        return this.http.get(this.URL + '/sales/seller');
    }
    getSalesHistory() {
        return this.http.get(this.URL + '/sales/history');
    }
    getBuyerDemographics() {
        return this.http.get(this.URL + '/demographics/buyer');
    }
    getSellerDemographics() {
        return this.http.get(this.URL + '/demographics/seller');
    }
    getProductPriceRanges() {
        return this.http.get(this.URL + '/price/range');
    }
};
ReportsService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], ReportsService);
export { ReportsService };
//# sourceMappingURL=reports.service.js.map