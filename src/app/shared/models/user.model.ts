/** Роль пользователя */
export type Role = 'admin' | 'user';

/** Модель пользователя */
export class User {
  role?: Role; // нет поля — обычный пользователь
  blocked?: boolean; // заблокирован администратором

  constructor(
    public email: string,
    public password: string,
    public name: string,
    public id?: number, // необязательное поле: id выдаёт сервер
  ) {}
}
