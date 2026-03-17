import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AvatarModule, ButtonGroupModule, ButtonModule, CardModule, FormModule, GridModule, NavModule, ProgressModule, TableModule, TabsModule, SharedModule, WidgetModule, } from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';
import { ChartjsModule } from '@coreui/angular-chartjs';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
let DashboardModule = class DashboardModule {
};
DashboardModule = __decorate([
    NgModule({
        imports: [
            DashboardRoutingModule,
            CardModule,
            NavModule,
            IconModule,
            TabsModule,
            CommonModule,
            GridModule,
            ProgressModule,
            ReactiveFormsModule,
            ButtonModule,
            FormModule,
            ButtonModule,
            ButtonGroupModule,
            ChartjsModule,
            AvatarModule,
            TableModule,
            SharedModule,
            WidgetModule,
            HttpClientModule,
        ],
        declarations: [DashboardComponent],
    })
], DashboardModule);
export { DashboardModule };
//# sourceMappingURL=dashboard.module.js.map