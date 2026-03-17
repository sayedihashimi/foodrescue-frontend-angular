import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BuyerDemographicsComponent } from './buyer-demographics.component';
import { SalesDetailsComponent } from './sales-details.component';
import { SalesSummaryComponent } from './sales-summary.component';
import { SellerDemographicsComponent } from './seller-demographics.component';
import { SellerSalesComponent } from './seller-sales.component';
const routes = [
    {
        path: '',
        data: {
            title: 'Reports',
        },
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'sales-summary',
            },
            {
                path: 'sales-summary',
                component: SalesSummaryComponent,
                data: {
                    title: 'Sales Summary',
                },
            },
            {
                path: 'sales-details',
                component: SalesDetailsComponent,
                data: {
                    title: 'Sales Details',
                },
            },
            {
                path: 'seller-sales',
                component: SellerSalesComponent,
                data: {
                    title: 'Seller Sales',
                },
            },
            {
                path: 'buyer-demographics',
                component: BuyerDemographicsComponent,
                data: {
                    title: 'Buyer Demographics',
                },
            },
            {
                path: 'seller-demographics',
                component: SellerDemographicsComponent,
                data: {
                    title: 'Seller Demographics',
                },
            },
        ],
    },
];
let ReportsRoutingModule = class ReportsRoutingModule {
};
ReportsRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], ReportsRoutingModule);
export { ReportsRoutingModule };
//# sourceMappingURL=reports-routing.module.js.map