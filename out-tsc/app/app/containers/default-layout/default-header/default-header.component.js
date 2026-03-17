import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
import { HeaderComponent } from '@coreui/angular';
let DefaultHeaderComponent = class DefaultHeaderComponent extends HeaderComponent {
    constructor(classToggler) {
        super();
        this.classToggler = classToggler;
        this.sidebarId = "sidebar";
        this.newMessages = new Array(4);
        this.newTasks = new Array(5);
        this.newNotifications = new Array(5);
    }
};
__decorate([
    Input()
], DefaultHeaderComponent.prototype, "sidebarId", void 0);
DefaultHeaderComponent = __decorate([
    Component({
        selector: 'app-default-header',
        templateUrl: './default-header.component.html',
    })
], DefaultHeaderComponent);
export { DefaultHeaderComponent };
//# sourceMappingURL=default-header.component.js.map