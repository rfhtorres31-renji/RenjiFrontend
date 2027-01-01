import { Component, EventEmitter, afterNextRender, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-menu',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './nav-menu.html',
  styleUrls: ['./nav-menu.css'] 
})
export class NavMenu {

  @Input() userFullName: string = "";
  isMenuOpen: boolean = true;
  @Input() isSideMenuOpen = false;
  @Output() sideMenuToggled = new EventEmitter<boolean>();
  animateSidebar = false;
  private pendingNavigation: string[] | null = null;

  constructor(private router: Router) 
  {
      afterNextRender(() => {
        this.animateSidebar = true;
      });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleSideMenu() {
    this.isSideMenuOpen = !this.isSideMenuOpen;
    this.sideMenuToggled.emit(this.isSideMenuOpen);
  }

  goToDashboard(): void {
    this.navigateAfterSidebarCloses(['dashboard']);
  }

  goToIncidentReport(): void {
    this.navigateAfterSidebarCloses(['incident-report']);
  }

  goToActionPlan(): void {
    this.navigateAfterSidebarCloses(['actionplan']);
  }

  goToActionPlanDashboard(): void {
    this.navigateAfterSidebarCloses(['actionplan-dashboard']);
  }

  goToSOPMaintenance(): void {
    this.navigateAfterSidebarCloses(['sop-maintenance']);
  }

  logout(): void {
    localStorage.removeItem('token');
    this.navigateAfterSidebarCloses(['/login']);
  }

  private navigateAfterSidebarCloses(commands: string[]): void {
    if (!this.isSideMenuOpen) {
      sessionStorage.setItem('isSideMenuOpen', 'false');
      void this.router.navigate(commands);
      return;
    }

    this.pendingNavigation = commands;
    this.isSideMenuOpen = false;
    this.sideMenuToggled.emit(false);
    sessionStorage.setItem('isSideMenuOpen', 'false');
  }

  onSidebarTransitionEnd(event: TransitionEvent): void {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform' ||
      !this.pendingNavigation
    ) {
      return;
    }

    const destination = this.pendingNavigation;
    this.pendingNavigation = null;
    void this.router.navigate(destination);
  }


}
