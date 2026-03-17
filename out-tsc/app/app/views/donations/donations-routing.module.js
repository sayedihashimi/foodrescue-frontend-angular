import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DonationsComponent } from './donations.component';
const routes = [
    {
        path: '',
        component: DonationsComponent,
        data: {
            title: 'Donations'
        }
    }
];
let DonationsRoutingModule = class DonationsRoutingModule {
};
DonationsRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], DonationsRoutingModule);
export { DonationsRoutingModule };
//# sourceMappingURL=donations-routing.module.js.map