import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';   // ✅ REQUIRED
import { Router } from '@angular/router';
import { PaymentService } from '../../payment.service';
import { Payment } from '../../../models/payment';

@Component({
  selector: 'app-payment-list',
  standalone: true,
  imports: [CommonModule],   // ✅ THIS FIXES *ngFor
  templateUrl: './payment-list.component.html',
})
export class PaymentListComponent implements OnInit {

  payments: Payment[] = [];

  constructor(
    private service: PaymentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments() {
    this.service.getAll().subscribe(data => {
      this.payments = data;
    });
  }

  // deletePayment(id: number) {
  //   this.service.delete(id).subscribe(() => {
  //     this.loadPayments();
  //   });
  // }

  deletePayment(id: number) {

  const confirmed = confirm('Are you sure you want to delete this payment?');

  if (!confirmed) {
    return;
  }

  this.service.delete(id).subscribe({
    next: () => {
      alert('Payment deleted successfully');
      this.loadPayments();   // refresh list
    },
    error: (err) => {
      alert('Delete failed');
      console.error(err);
    }
  });
}


  editPayment(id: number) {
    this.router.navigate(['/payments/edit', id]);
  }
}
