import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { AgGridModule } from 'ag-grid-angular';
import { NavMenu } from '../shared/nav-menu/nav-menu';
import { NgxSpinnerModule } from 'ngx-spinner';

@Component({
  selector: 'app-sopmaintenance',
  imports: [NavMenu, NgxSpinnerModule, AgGridModule],
  templateUrl: './sopmaintenance.html',
  styleUrl: './sopmaintenance.css'
})
export class SOPMaintenance implements OnInit {
    isSideMenuOpen = false;
    userFullName: string = "";

    constructor(private userService: UserService,
                private spinner: NgxSpinnerService,
    ){}

    ngOnInit(): void {
        this.loadData();
    }


    loadData(): void {

        this.spinner.hide();

        this.userService.userName$.subscribe(name => {
              this.userFullName = name?.toUpperCase() ?? "";
        });

        //this.spinner.show();



    }
}
