import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { navItems } from './_nav';
let DefaultLayoutComponent = class DefaultLayoutComponent {
    constructor() {
        this.navItems = navItems;
        this.perfectScrollbarConfig = {
            suppressScrollX: true,
        };
    }
};
DefaultLayoutComponent = __decorate([
    Component({
        selector: 'app-dashboard',
        templateUrl: './default-layout.component.html',
        styleUrls: ['./default-layout.component.scss'],
    })
], DefaultLayoutComponent);
export { DefaultLayoutComponent };
//# sourceMappingURL=default-layout.component.js.map