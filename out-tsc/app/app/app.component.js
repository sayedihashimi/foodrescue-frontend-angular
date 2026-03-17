import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavigationEnd } from '@angular/router';
import { iconSubset } from './icons/icon-subset';
let AppComponent = class AppComponent {
    constructor(router, titleService, iconSetService) {
        this.router = router;
        this.titleService = titleService;
        this.iconSetService = iconSetService;
        this.title = 'Food Rescue';
        titleService.setTitle(this.title);
        // iconSet singleton
        iconSetService.icons = { ...iconSubset };
    }
    ngOnInit() {
        this.router.events.subscribe((evt) => {
            if (!(evt instanceof NavigationEnd)) {
                return;
            }
        });
    }
};
AppComponent = __decorate([
    Component({
        selector: 'app-root',
        template: '<router-outlet></router-outlet>',
    })
], AppComponent);
export { AppComponent };
//# sourceMappingURL=app.component.js.map