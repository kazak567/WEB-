import { Directive, ElementRef, HostBinding, HostListener } from '@angular/core';

/** Выпадающее меню: по клику добавляет или убирает класс open */
@Directive({ selector: '[appDropdown]', standalone: false })
export class DropdownDirective {
  @HostBinding('class.open') isOpen = false;

  constructor(private element: ElementRef<HTMLElement>) {}

  @HostListener('click')
  toggle(): void {
    this.isOpen = !this.isOpen;
  }

  // Клик мимо меню закрывает его
  @HostListener('document:click', ['$event.target'])
  closeOutside(target: EventTarget | null): void {
    if (!this.element.nativeElement.contains(target as Node)) this.isOpen = false;
  }
}
