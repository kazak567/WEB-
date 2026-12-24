/** Сообщение пользователю */
export class Message {
  constructor(
    public type: 'success' | 'danger',
    public text: string,
  ) {}
}
