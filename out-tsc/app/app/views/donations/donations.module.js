import { __decorate } from "tslib";
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardModule, GridModule, NavModule, UtilitiesModule, TabsModule, TableModule, ButtonModule, ModalModule, FormModule, } from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';
import { DonationsComponent } from './donations.component';
// Theme Routing
import { DonationsRoutingModule } from './donations-routing.module';
let DonationsModule = class DonationsModule {
};
DonationsModule = __decorate([
    NgModule({
        imports: [
            CommonModule,
            DonationsRoutingModule,
            CardModule,
            GridModule,
            UtilitiesModule,
            IconModule,
            NavModule,
            TabsModule,
            TableModule,
            ButtonModule,
            ModalModule,
            FormModule,
            FormsModule,
        ],
        declarations: [
            DonationsComponent,
        ],
    })
], DonationsModule);
export { DonationsModule };
//# sourceMappingURL=donations.module.js.map