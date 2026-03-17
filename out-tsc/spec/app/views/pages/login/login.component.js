import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Credentials } from '../../../dtos/Credentials';
let LoginComponent = class LoginComponent {
    constructor(authService, router) {
        this.authService = authService;
        this.router = router;
        this.credentials = new Credentials();
        this.showError = false;
    }
    login() {
        this.authService.login(this.credentials).subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.router.navigate(['/dashboard']);
            }
            else {
                this.showError = true;
            }
        });
    }
};
LoginComponent = __decorate([
    Component({
        selector: 'app-login',
        templateUrl: './login.component.html',
        styleUrls: ['./login.component.scss'],
    })
], LoginComponent);
export { LoginComponent };
//# sourceMappingURL=login.component.js.map