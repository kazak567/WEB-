import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable, catchError, map, of, switchMap, timer } from 'rxjs';
import { User } from '../../shared/models/user.model';
import { UsersService } from '../../shared/services/users.service';

@Component({
  selector: 'app-registration',
  standalone: false,
  templateUrl: './registration.html',
})
export class Registration {
  error = signal('');
  form: FormGroup<{
    email: FormControl<string>;
    password: FormControl<string>;
    name: FormControl<string>;
    agree: FormControl<boolean>;
  }>;

  constructor(private usersService: UsersService, private router: Router, cdr: ChangeDetectorRef) {
    this.form = new FormGroup({
      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
        asyncValidators: [this.forbiddenEmails.bind(this)],
      }),
      password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
      name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      agree: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
    });
    // Ответ асинхронного валидатора приходит позже: просим Angular перерисовать форму
    this.form.statusChanges.subscribe(() => cdr.markForCheck());
  }

  /** Асинхронный валидатор: занят ли email */
  forbiddenEmails(control: AbstractControl): Observable<ValidationErrors | null> {
    return timer(400).pipe( // ждём паузу в наборе
      switchMap(() => this.usersService.getUserByEmail(control.value)),
      map(user => (user ? { forbiddenEmail: true } : null)),
      catchError((e: Error) => {
        this.error.set(e.message);
        return of({ serverError: true });
      }),
    );
  }

  onSubmit(): void {
    const { email, password, name } = this.form.getRawValue();
    this.usersService.createNewUser(new User(email, password, name)).subscribe({
      next: () => this.router.navigate(['/login'], { queryParams: { nowCanLogin: true } }),
      error: (e: Error) => this.error.set(e.message),
    });
  }
}
