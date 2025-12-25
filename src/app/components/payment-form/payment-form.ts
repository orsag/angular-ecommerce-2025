import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { ViewPanel } from '../../directives/view-panel';

@Component({
  selector: 'app-payment-form',
  imports: [MatIcon, MatRadioButton, MatRadioGroup, ViewPanel],
  template: `
    <div appViewPanel>
      <h2 class="text-2x1 font-bold mb-6 flex items-center gap-2">
        <mat-icon>payment</mat-icon>
        Payment Options
      </h2>
      <div>
        I
        <mat-radio-group [value]="'stripe'">
          <mat-radio-button value="stripe">
            <img src="stripe-logo.png" alt="Stripe" class="h-6" />
          </mat-radio-button>
        </mat-radio-group>
      </div>
    </div>
  `,
  styles: ``,
})
export class PaymentForm {}
