import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NewUser } from '../../dtos/NewUser';
let DonationsComponent = class DonationsComponent {
    constructor(usersService) {
        this.usersService = usersService;
        this.admin = new NewUser();
    }
    ngOnInit() {
        this.getAdmins();
    }
    getAdmins() {
        this.usersService.getAdmins().subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.users = res.data;
            }
        });
    }
    addAdmin() {
        this.usersService.addAdmin(this.admin).subscribe((res) => {
            if (res.status.toLowerCase() == 'ok') {
                this.admin = new NewUser();
                this.getAdmins();
            }
        });
    }
    toggleStatus(user) {
        console.log(user);
        if (user.status == 'Active') {
            this.usersService.blockAdmin(user).subscribe((res) => {
                if (res.status.toLowerCase() == 'ok') {
                    this.getAdmins();
                }
            });
        }
        else {
            this.usersService.unblockAdmin(user).subscribe((res) => {
                if (res.status.toLowerCase() == 'ok') {
                    this.getAdmins();
                }
            });
        }
    }
};
DonationsComponent = __decorate([
    Component({
        templateUrl: 'donations.component.html',
    })
], DonationsComponent);
export { DonationsComponent };
//# sourceMappingURL=donations.component.js.map