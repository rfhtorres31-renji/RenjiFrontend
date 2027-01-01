import { Component, OnInit } from '@angular/core';
import { NavMenu } from '../shared/nav-menu/nav-menu';
import { UserService } from '../services/user.service';
import { ActivatedRoute } from '@angular/router';
import { SopService } from '../services/sop.service';

@Component({
  selector: 'app-sopedit',
  imports: [NavMenu],
  templateUrl: './sopedit.html',
  styleUrl: './sopedit.css'
})
export class Sopedit implements OnInit
{
  isSideMenuOpen: boolean = false;
  userFullName: string = '';
  id!: number;

  constructor(private userService: UserService,
              private sopService: SopService,
              private route: ActivatedRoute
  )
  {

  }

  ngOnInit(): void 
  { 
     this.loadData();
  }


  loadData() : void
  {   
        this.userService.userName$.subscribe(name => {
              this.userFullName = name?.toUpperCase() ?? "";
        });

        this.route.paramMap.subscribe(params => {
            this.id = Number(params.get('id'));
        });
        
        console.log(this.id);
        this.sopService.retrieveSOPEdit(this.id).subscribe(
          { 
            
            next: (response) =>
            {
              console.log(this.id);
              console.log(response);
            },
            error: (err) =>
            {

            }
          }
        )
  }
  


}
