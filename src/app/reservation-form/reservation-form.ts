import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReservationService } from '../reservation/reservation';
import { Reservation } from '../models/reservation';
import { Router ,ActivatedRoute} from '@angular/router';
import { Home } from '../home/home';

@Component({
  standalone: true,
  selector: 'app-reservation-form',
  imports: [ ReactiveFormsModule, CommonModule, RouterLink, Home],
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css',
})
export class ReservationForm  implements OnInit{

  reservationForm: FormGroup = new FormGroup({});
  id?: string | number;

  constructor(
    private formBuilder: FormBuilder,
    private reservationService: ReservationService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.reservationForm=this.formBuilder.group({
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      guestName: ['', Validators.required],
      guestEmail: ['', [Validators.required, Validators.email]],
      roomNumber: ['', Validators.required]
    });

    let id = this.activatedRoute.snapshot.params['id'];
   
    
    if (id) {
      this.reservationService.getReservation(id).subscribe(reservation => {
        if (reservation) {
          this.reservationForm.patchValue(reservation);
        }
      });
    }
  }
  onSubmit() {
    if (this.reservationForm.valid) {
      let reservation: Reservation = this.reservationForm.value;
      let id = this.activatedRoute.snapshot.params['id'];
      if (id) {
        this.reservationService.updateReservation(id, reservation).subscribe(() => {
          console.log('Reservation updated successfully');
        });
        
      }
      else {

        this.reservationService.addReservation(reservation).subscribe(() => {
          console.log('Reservation added successfully');
        });
      }
     this.router.navigate(['/list']);
    }
  }
}
