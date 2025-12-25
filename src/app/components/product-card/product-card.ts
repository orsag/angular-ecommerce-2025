import { Component, computed, inject, input, output } from '@angular/core';
import { Product } from '../../models/product';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../store/store';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [MatButton, MatIcon, RouterLink],
  template: `
    <div
      class="relative bg-white cursor-pointer rounded-xl shadow-lg overflow-hidden flex flex-col h-full transition-all duration-200 ease-out hover:translate-y-1 hover:shadow-xl"
    >
      <img
        [src]="product().imageUrl"
        class="w-full h-[300px] object-cover rounded-t-xl"
        [routerLink]="['/product', product().id]"
        [style.view-transition-name]="'productimage' + product().id"
      />

      <ng-content />

      <!-- <button
        class="!absolute z-10 top-3 right-3 w-10 h-10 rounded-full !bg-white border-0 shadow-md 
        flex items-center justify-center cursor-pointer 
        transition-all duration-200 hover:scale-110 hover:shadow-lg"
        [class]="isInWishlist() ? '!text-red-500' : '!text-grey-400'"
        matIconButton
        (click)="toggleWishList(product())"
      >
        <mat-icon>{{ isInWishlist() ? 'favorite' : 'favorite-border' }}</mat-icon>
      </button> -->

      <div class="p-5 flex flex-col flex-1">
        <h3
          class="text-lg font-semibold text-gray-900 mb-2 leading-tight"
          [routerLink]="['/product', product().id]"
        >
          {{ product().name }}
        </h3>
        <p class="text-sm text-grey-600 mb-4 flex-1 leading-relaxed">
          {{ product().description }}
        </p>
        <!-- rating -->
        <div class="text-sm font-medium mb-4">
          {{ product().inStock ? 'In Stock' : 'Out of stock' }}
        </div>
        <div class="flex items-center justify-between mt-auto">
          <span class="text-2xl font-bold text-gray-900"> \${{ product().price }}</span>
          <button
            matButton="filled"
            class="flex items-center gap-2"
            (click)="store.addToCart(product())"
          >
            <mat-icon>shopping_cart</mat-icon>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductCard {
  product = input.required<Product>();

  store = inject(EcommerceStore);

  // isInWishlist = computed(() => this.store.wishlistItems().find((p) => p.id === this.product().id));

  // toggleWishList(product: Product) {
  //   if (this.isInWishlist()) {
  //     this.store.removeWishList(product);
  //   } else {
  //     this.store.addToWishlist(product);
  //   }
  // }
}
