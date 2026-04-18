import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface Opportunity {
  company: string;
  offer: string;
  deadline: string;
  budget: string;
}

const DATA: Opportunity[] = [
  { company: 'NovaCorp', offer: 'Compute Offer', deadline: 'May 24', budget: '$20k-$30k' },
  { company: 'Stellar Ventures', offer: 'Hybrid Work', deadline: 'Jun 2', budget: '$10k-$20k' },
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatTableModule, ReactiveFormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  displayedColumns: string[] = ['company', 'offer', 'deadline', 'budget'];
  dataSource = new MatTableDataSource(DATA);

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.group({
      company: ['', Validators.required],
      offer: ['', Validators.required],
      budget: ['', Validators.required],
      deadline: ['', Validators.required]
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  submit() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }
}
