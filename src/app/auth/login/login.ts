import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Message } from '../../shared/models/message.model';
import { AuthService } from '../../shared/services/auth.service';
import { UsersService } from '../../shared/services/users.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
})
export class Login implements OnInit {
  // signal нужен, чтобы экран обновился после ответа сервера и таймера (без zone.js)
  message = signal<Message | null>(null);

  form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(6)] }),
  });

  constructor(
    private usersService: UsersService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    // Пришли после регистрации
    if (this.route.snapshot.queryParams['nowCanLogin']) {
      this.showMessage(new Message('success', 'Теперь вы можете войти в систему'));
    }
  }

  onSubmit(): void {
    const { email, password } = this.form.getRawValue();
    this.usersService.getUserByEmail(email).subscribe({
      next: user => {
        if (!user) {
          this.showMessage(new Message('danger', 'Такого пользователя не существует'));
        } else if (user.password !== password) {
          this.showMessage(new Message('danger', 'Неверный пароль'));
        } else if (user.blocked) {
          this.showMessage(new Message('danger', 'Ваш аккаунт заблокирован администратором'));
        } else {
          this.authService.login(user);
          this.router.navigate(['/system', 'shelf']);
        }
      },
      error: (e: Error) => this.showMessage(new Message('danger', e.message)),
    });
  }

  private showMessage(message: Message): void {
    this.message.set(message);
    setTimeout(() => this.message.set(null), 5000);
  }
}
