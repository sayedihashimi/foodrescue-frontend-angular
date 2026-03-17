import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
let UsersService = class UsersService {
    constructor(http) {
        this.http = http;
        this.URL = 'http://170.64.156.57:8001/api';
    }
    getSellers() {
        return this.http.get(this.URL + '/seller');
    }
    addSeller(seller) {
        const body = JSON.stringify(seller);
        const headers = { 'content-type': 'application/json' };
        return this.http.post(this.URL + '/seller', body, { headers: headers });
    }
    blockSeller(seller) {
        const body = JSON.stringify(seller);
        const headers = { 'content-type': 'application/json' };
        return this.http.put(this.URL + '/seller/block', body, {
            headers: headers,
        });
    }
    unblockSeller(seller) {
        const body = JSON.stringify(seller);
        const headers = { 'content-type': 'application/json' };
        return this.http.put(this.URL + '/seller/unblock', body, {
            headers: headers,
        });
    }
    getBuyers() {
        return this.http.get(this.URL + '/buyer');
    }
    addBuyer(buyer) {
        const body = JSON.stringify(buyer);
        const headers = { 'content-type': 'application/json' };
        return this.http.post(this.URL + '/buyer', body, { headers: headers });
    }
    blockBuyer(buyer) {
        const body = JSON.stringify(buyer);
        const headers = { 'content-type': 'application/json' };
        return this.http.put(this.URL + '/buyer/block', body, {
            headers: headers,
        });
    }
    unblockBuyer(buyer) {
        const body = JSON.stringify(buyer);
        const headers = { 'content-type': 'application/json' };
        return this.http.put(this.URL + '/buyer/unblock', body, {
            headers: headers,
        });
    }
    getAdmins() {
        return this.http.get(this.URL + '/admin');
    }
    addAdmin(admin) {
        const body = JSON.stringify(admin);
        const headers = { 'content-type': 'application/json' };
        return this.http.post(this.URL + '/admin', body, { headers: headers });
    }
    blockAdmin(admin) {
        const body = JSON.stringify(admin);
        const headers = { 'content-type': 'application/json' };
        return this.http.put(this.URL + '/admin/block', body, {
            headers: headers,
        });
    }
    unblockAdmin(admin) {
        const body = JSON.stringify(admin);
        const headers = { 'content-type': 'application/json' };
        return this.http.put(this.URL + '/admin/unblock', body, {
            headers: headers,
        });
    }
    getLogisticsStaffs() {
        return this.http.get(this.URL + '/logisticsStaff');
    }
    addLogisticsStaff(logisticsStaff) {
        const body = JSON.stringify(logisticsStaff);
        const headers = { 'content-type': 'application/json' };
        return this.http.post(this.URL + '/logisticsStaff', body, {
            headers: headers,
        });
    }
    blockLogisticsStaff(logisticsStaff) {
        const body = JSON.stringify(logisticsStaff);
        const headers = { 'content-type': 'application/json' };
        return this.http.put(this.URL + '/logisticsStaff/block', body, {
            headers: headers,
        });
    }
    unblockLogisticsStaff(logisticsStaff) {
        const body = JSON.stringify(logisticsStaff);
        const headers = { 'content-type': 'application/json' };
        return this.http.put(this.URL + '/logisticsStaff/unblock', body, {
            headers: headers,
        });
    }
};
UsersService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], UsersService);
export { UsersService };
//# sourceMappingURL=users.service.js.map