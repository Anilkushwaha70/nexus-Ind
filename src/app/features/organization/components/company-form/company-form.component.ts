import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { OrganizationService, Company } from '../../services/organization.service';

@Component({
  selector: 'app-company-form',
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.scss']
})
export class CompanyFormComponent implements OnInit {
  companyForm!: FormGroup;
  isEditMode = false;
  companyId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private organizationService: OrganizationService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.companyId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.companyId;

    this.companyForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required]
    });

    if (this.isEditMode) {
      this.organizationService.getCompany(this.companyId!).subscribe(company => {
        this.companyForm.patchValue(company);
      });
    }
  }

  saveCompany(): void {
    if (this.companyForm.valid) {
      const companyData: Company = this.companyForm.value;

      if (this.isEditMode) {
        this.organizationService.updateCompany(this.companyId!, companyData).subscribe(() => {
          this.router.navigate(['/app/organization']);
        });
      } else {
        this.organizationService.createCompany(companyData).subscribe(() => {
          this.router.navigate(['/app/organization']);
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/app/organization']);
  }
}
