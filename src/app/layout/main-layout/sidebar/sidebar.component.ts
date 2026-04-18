import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  isCatalogOpen = true;
  isOpportunitiesOpen = false;

  toggleCatalog() {
    this.isCatalogOpen = !this.isCatalogOpen;
  }

  toggleOpportunities() {
    this.isOpportunitiesOpen = !this.isOpportunitiesOpen;
  }
}
