import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { OrganizationService, Company } from '../../services/organization.service';

@Component({
  selector: 'app-company-list',
  templateUrl: './company-list.component.html',
  styleUrl: './company-list.component.scss'
})
export class CompanyListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'location', 'actions'];
  dataSource!: MatTableDataSource<Company>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private organizationService: OrganizationService, private router: Router) { }

  ngOnInit() {
    this.loadCompanies();
  }

  loadCompanies() {
    this.organizationService.getCompanies().subscribe(companies => {
      this.dataSource = new MatTableDataSource(companies);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  editCompany(id: number) {
    this.router.navigate(['/app/organization', id, 'edit']);
  }

  deleteCompany(id: number) {
    if (confirm('Are you sure you want to delete this company?')) {
      this.organizationService.deleteCompany(id).subscribe(() => {
        // Refresh the list after deletion
        this.loadCompanies();
      });
    }
  }

  addCompany() {
    this.router.navigate(['/app/organization/new']);
  }
}
