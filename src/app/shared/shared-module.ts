import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

/** Общие модули для auth и system */
@NgModule({
  exports: [CommonModule, FormsModule, ReactiveFormsModule],
})
export class SharedModule {}
