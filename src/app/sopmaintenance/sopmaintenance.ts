import { Component, HostListener, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { AgGridModule } from 'ag-grid-angular';
import { NavMenu } from '../shared/nav-menu/nav-menu';
import { NgxSpinnerModule } from 'ngx-spinner';
import { SopService } from '../services/sop.service';
import { formatDate, } from '@angular/common';
import { Router } from '@angular/router';
import { NewSopModal } from '../modals/new-sop-modal/new-sop-modal';
import { ButtonCellRendererComponent } from '../utils/button-cell-renderer-component/button-cell-renderer-component';
import { SopEditButtonRenderer } from '../utils/sop-edit-button-renderer/sop-edit-button-renderer';

@Component({
  selector: 'app-sopmaintenance',
  imports: [NavMenu, NgxSpinnerModule, AgGridModule, NewSopModal, ],
  templateUrl: './sopmaintenance.html',
  styleUrl: './sopmaintenance.css'
})
export class SOPMaintenance implements OnInit 
{
    isSideMenuOpen = sessionStorage.getItem('isSideMenuOpen') === 'true';
    userFullName: string = "";
    showSOPModal: boolean = false;
    sopDetail: any;

           // ======================= SOP Maintenance Grid ================================= // 
           columnDefs = [
              { field: 'Id', 
                headerName: 'Id', 
                sortable: true, 
                filter: true, 
                width: 70 
              },
              { field: 'Title', 
                headerName: 'Title', 
                sortable: true, 
                filter: true, 
                width: 500 
              },
              { field: 'Hazards', 
                headerName: 'Hazards', 
                sortable: true, 
                filter: true 
              },
              { field: 'AccidentType', 
                headerName: 'Accident Type', 
                sortable: true, 
                filter: true 
              },
              { field: 'CreatedAt', 
                headerName: 'Created At', 
                sortable: true, 
                filter: true, 
                valueFormatter: (params: any) => params.value ? formatDate(params.value, 'MMM d, y h:mm a', 'en-US') : ''  
              },
              { field: 'UpdatedAt', 
                headerName: 'Updated At', 
                sortable: true, 
                filter: true 
              },
              {
                headerName: 'Actions',
                cellRenderer: 'sopEditButtonRenderer',
                sortable: false,
                filter: false,
                width: 110
              }
           ]
           
            defaultColDef = {
              minWidth: 150,
              resizable: true,
              autoHeaderHeight: true,
              cellStyle: { textAlign: 'center' }
            };
        
            rowData: any[] = [];
        
            components  = {
                 sopEditButtonRenderer: SopEditButtonRenderer
            };
        
            onRowDoubleClicked(event: any): void 
            {
                this.showSOPModal = true;
                this.sopDetail = event.data;
                // this.incidentDetail = event.data;
                console.log(this.showSOPModal);
                console.log(this.sopDetail);
            };

        
            
         // ============================================================================== //

    constructor(private userService: UserService,
                private sopService: SopService,
                private router: Router,
                private spinner: NgxSpinnerService,
    ){}

    ngOnInit(): void {
        this.loadData();
    }


    loadData(): void {
        this.spinner.show();

        this.userService.userName$.subscribe(name => {
              this.userFullName = name?.toUpperCase() ?? "";
        });
        

        // Retrieve SOP Records
        this.sopService.retrieveSOP().subscribe(
          {
            next: (response) =>
            {   
                console.log('SOP response:', response);
                console.log('details is array:', Array.isArray(response.details));
                console.log('details:', response.details);

                if(Array.isArray(response.details))
                {  
                   this.rowData = response.details;
                   this.spinner.hide();
                   console.log(response.details);
                }

            },
            error: (err) =>
            {
               console.error(err);
               if(err.status == 401)
               { 
                 this.spinner.hide();
                 this.router.navigate(['login']);
               }
            }
          }  
        );

    }

    editSop(sop: any): void 
    { 
      console.log(sop);
      this.router.navigate(['/sop-edit', sop.Id]);
    }
    
    closeModal(): void
    {
       this.showSOPModal = false;
    }

    onSideMenuToggled(isOpen: boolean): void {
      this.isSideMenuOpen = isOpen;
      sessionStorage.setItem('isSideMenuOpen', String(isOpen));
    }

}
