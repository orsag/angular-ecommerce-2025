import { Component, computed, inject, input } from '@angular/core';
import { Product } from '../../models/product';
import { EcommerceStore } from '../../store/store';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-toggle-wishlist-button',
  imports: [MatIcon, MatIconButton],
  template: `
    <button
      [class]="isInWishlist() ? '!text-red-500' : '!text-grey-400'"
      matIconButton
      (click)="toggleWishList(product())"
    >
      <mat-icon>{{ isInWishlist() ? 'favorite' : 'favorite-border' }}</mat-icon>
    </button>
  `,
  styles: ``,
})
export class ToggleWishlistButton {
  product = input.required<Product>();
  store = inject(EcommerceStore);

  // class="!bg-white border-0 shadow-md
  // flex items-center justify-center cursor-pointer
  // transition-all duration-200 hover:scale-110 hover:shadow-lg"

  isInWishlist = computed(() => this.store.wishlistItems().find((p) => p.id === this.product().id));

  toggleWishList(product: Product) {
    if (this.isInWishlist()) {
      this.store.removeWishList(product);
    } else {
      this.store.addToWishlist(product);
    }
  }
}
