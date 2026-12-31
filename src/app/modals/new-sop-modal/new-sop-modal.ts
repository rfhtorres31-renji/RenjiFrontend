import { CommonModule } from '@angular/common';
import { Component, Input, Output, OnInit, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component(
  {
  selector: 'app-new-sop-modal',
  imports: [CommonModule, MatIconModule],
  templateUrl: './new-sop-modal.html',
  styleUrl: './new-sop-modal.css'
  })
export class NewSopModal implements OnInit
{
  @Input() show = false;
  @Input() sopDetail: any; 
  @Output() close = new EventEmitter<void>();
  

  constructor()
  {

  }


  ngOnInit(): void 
  {
    
  }

  onClose(): void 
  {
    this.close.emit();
  }

}
