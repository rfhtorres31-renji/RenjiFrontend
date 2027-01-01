import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';

@Component({
  selector: 'app-sop-edit-button-renderer',
  imports: [],
  templateUrl: './sop-edit-button-renderer.html',
  styleUrl: './sop-edit-button-renderer.css'
})
export class SopEditButtonRenderer 
{
  params: any;

  agInit(params: any): void {
    this.params = params;
  }

  refresh(): boolean {
    return false;
  }

  onClick(): void {
    this.params.context.componentParent.editSop(this.params.data);
    console.log(this.params.data);
  }
}

