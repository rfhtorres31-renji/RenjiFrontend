import { Component, OnInit } from '@angular/core';
import { NavMenu } from '../shared/nav-menu/nav-menu';
import { UserService } from '../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SopService } from '../services/sop.service';
import { NgxSpinnerService, NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReportsService } from '../services/reports.service';
import { AccidentTypes } from '../interfaces/report';

@Component({
  selector: 'app-sopedit',
  imports: [NavMenu, NgxSpinnerModule, FormsModule, CommonModule],
  templateUrl: './sopedit.html',
  styleUrl: './sopedit.css'
})
export class Sopedit implements OnInit
{
  isSideMenuOpen = sessionStorage.getItem('isSideMenuOpen') === 'true';
  userFullName: string = '';
  id!: number;
  sopDetail: any = 
  {
    Title: '',
    Hazards: '',
    AccidentType: '',
  };
  accidentTypes!: AccidentTypes[];
  private readonly addedSteps = new WeakSet<object>();

  constructor(private userService: UserService,
              private sopService: SopService,
              private reportsService: ReportsService,
              private route: ActivatedRoute,
              private router: Router,
              private spinner: NgxSpinnerService
  )
  {

  }

  ngOnInit(): void 
  { 
     this.loadData();
     console.log("test");
  }


  loadData() : void
  {     
        this.spinner.show();

        this.userService.userName$.subscribe(name => {
              this.userFullName = name?.toUpperCase() ?? "";
        });

        this.route.paramMap.subscribe(params => {
            this.id = Number(params.get('id'));
        });

        this.reportsService.getAccidentTypes().subscribe(
          {
            next: (res) =>
            {
                this.accidentTypes = res.details;
                console.log(this.accidentTypes);
            },

            error: (err) =>
            {
                console.error(err);
            }
          }
        )

        console.log(this.id);
        this.sopService.retrieveSOPEdit(this.id).subscribe(
          { 
            next: (response) =>
            {
              console.log(this.id);
              console.log(response);
              this.sopDetail.Title = response.details.Title;
              this.sopDetail.Hazards = response.details.Hazards;
              this.sopDetail.AccidentType = response.details.AccidentType;
              this.sopDetail.Steps = response.details.Steps ?? [];
              this.spinner.hide();
            },
            error: (err) =>
            {
              console.error(err);
              this.spinner.hide();
            }
          }
        )
  }

  onSideMenuToggled(isOpen: boolean): void {
      this.isSideMenuOpen = isOpen;
      sessionStorage.setItem('isSideMenuOpen', String(isOpen));
  }

  onCancel(): void
  {
    this.router.navigate(['sop-maintenance']);
  }

  addStep(): void {
    const steps = this.sopDetail.Steps ?? [];
    const nextStepNo =
      steps.reduce((max: number, step: any) => Math.max(max, Number(step.StepNo) || 0), 0) + 1;

    const newStep = { StepNo: nextStepNo, Description: '' };
    this.addedSteps.add(newStep);
    this.sopDetail.Steps = [...steps, newStep];
  }

  isNewStep(step: object): boolean {
    return this.addedSteps.has(step);
  }

  removeNewStep(index: number): void {
    const steps = this.sopDetail.Steps;
    const step = steps?.[index];

    if (!step || !this.addedSteps.has(step)) {
      return;
    }

    this.addedSteps.delete(step);
    steps.splice(index, 1);
    steps.forEach((item: any, i: number) => {
      item.StepNo = i + 1;
    });
  }

  onSubmit(form: NgForm): void 
  {   
      this.spinner.show();

      if (form.invalid) {
        form.control.markAllAsTouched();
        this.spinner.hide();
        return;
      }
      
      const updatedSop = { Id: this.id,
                           ...this.sopDetail
                         };
      
      this.sopService.sopUpdate(updatedSop).subscribe(
        {
          next: (res) =>
          {  
             this.spinner.hide();
          },
          error: (err) => 
          {  
             this.spinner.hide();
             console.error(err);
             // if unauthorize
            if (err.status == 401) 
            {
              this.router.navigate(['login']);
            }
          }
        }
      )
  }
  


}
