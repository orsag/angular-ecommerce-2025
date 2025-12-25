import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { ViewPanel } from '../../directives/view-panel';
import { MatFormField } from '@angular/material/form-field';

@Component({
  selector: 'app-shipping-form',
  imports: [MatIcon, ViewPanel, MatFormField],
  template: `
    <div appViewPanel>
      <h2 class="text-2x1 font-bold mb-6 flex items-center gap-2">
        <mat-icon>local_shipping</mat-icon>
        Shipping Information
      </h2>

      <form class="grid grid-cols-1 1g:grid-cols-2 gap-4">
        <mat-form-field> <input matInput type="text" placeholder="First Name" /> </mat-form-field>
        <mat-form-field> <input matInput type="text" placeholder="Last Name" /> </mat-form-field>
        <mat-form-field class="col-span-2">
          <textarea matInput type="text" placeholder="Address"></textarea>
        </mat-form-field>
        <mat-form-field>
          <input matInput type="text" placeholder="City" />
        </mat-form-field>
        <mat-form-field>
          <input matInput type="text" placeholder="State" />
        </mat-form-field>
        <mat-form-field class="col-span-2">
          <input matInput type="text" placeholder="Zip" />
        </mat-form-field>
      </form>
    </div>
  `,
  styles: ``,
})
export class ShippingForm {}
