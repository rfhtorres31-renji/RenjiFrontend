import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { AgGridModule } from 'ag-grid-angular';
import { NavMenu } from '../shared/nav-menu/nav-menu';
import { NgxSpinnerModule } from 'ngx-spinner';
import { SopService } from '../services/sop.service';

@Component({
  selector: 'app-sopmaintenance',
  imports: [NavMenu, NgxSpinnerModule, AgGridModule],
  templateUrl: './sopmaintenance.html',
  styleUrl: './sopmaintenance.css'
})
export class SOPMaintenance implements OnInit {
    isSideMenuOpen = false;
    userFullName: string = "";


           // ======================= SOP Maintenance Grid ================================= // 
           columnDefs = [
              { field: 'Id', headerName: 'Id', sortable: true, filter: true },
              { field: 'Title', headerName: 'Title', sortable: true, filter: true, width: 500 },
              { field: 'Hazards', headerName: 'Hazards', sortable: true, filter: true },
              { field: 'Created At', headerName: 'CreatedAt', sortable: true, filter: true },
              { field: 'Update At', headerName: 'UpdatedAt', sortable: true, filter: true },
              //{headerName: 'Action', cellRenderer: 'buttonCellRenderer'}
           ]
           
            defaultColDef = {
              minWidth: 150,
              resizable: true,
              autoHeaderHeight: true,
              cellStyle: { textAlign: 'center' }
            };
        
            rowData: any[] = [];
        
            components  = {
            //    buttonCellRenderer: ButtonCellRendererComponent
            };
        
            onRowDoubleClicked(event: any): void {
                // this.showModal3 = true;
                // this.incidentDetail = event.data;
                // console.log(this.incidentDetail);
            }
        
            
         // ============================================================================== //

    constructor(private userService: UserService,
                private sopService: SopService,
                private spinner: NgxSpinnerService,
    ){}

    ngOnInit(): void {
        this.loadData();
    }


    loadData(): void {

        this.userService.userName$.subscribe(name => {
              this.userFullName = name?.toUpperCase() ?? "";
        });
        

        // Retrieve SOP Records
        this.sopService.retrieveSOP().subscribe(
          {
            next: (response) =>
            {

                    console.log(response);
      

            },

            error: (err) =>
            {
                console.error(err);
            }
          }  
        );
       
    

    }
}
