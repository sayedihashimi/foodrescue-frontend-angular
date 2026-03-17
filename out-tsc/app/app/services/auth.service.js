import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { FOOD_RESCUE_BACKEND, } from '../shared/constants/urls';
let AuthService = class AuthService {
    constructor(http) {
        this.http = http;
    }
    login(credentials) {
        const body = JSON.stringify(credentials);
        const headers = { 'content-type': 'application/json' };
        return this.http.post(FOOD_RESCUE_BACKEND + '/login', body, {
            headers: headers,
        });
    }
};
AuthService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map