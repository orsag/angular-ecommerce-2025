import { Component, computed, inject, input, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCard } from '../../components/product-card/product-card';
import { MatSidenavContainer, MatSidenavContent, MatSidenav } from '@angular/material/sidenav';
import { MatNavList, MatListItem } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { EcommerceStore } from '../../store/store';
import { ToggleWishlistButton } from '../../components/toggle-wishlist-button/toggle-wishlist-button';

@Component({
  selector: 'app-products-grid',
  imports: [
    ProductCard,
    MatSidenavContainer,
    MatSidenavContent,
    MatSidenav,
    MatNavList,
    MatListItem,
    RouterLink,
    TitleCasePipe,
    ToggleWishlistButton,
  ],
  template: `
    <mat-sidenav-container class="h-full">
      <mat-sidenav mode="side" opened="true">
        <div class="p-6">
          <h2 class="text-lg text-gray-900">Categories</h2>
          <mat-nav-list>
            @for (_category of categories(); track _category) {
            <mat-list-item
              [activated]="_category === category()"
              class="my-2"
              [routerLink]="['/products', _category]"
            >
              <span
                matListItemTitle
                class="font-medium"
                [class]="_category === category() ? '!text-white' : null"
                >{{ _category | titlecase }}</span
              >
            </mat-list-item>
            }
          </mat-nav-list>
        </div>
      </mat-sidenav>
      <mat-sidenav-content class="bg-gray-100 p-6 h-full">
        <h1 class="text-2xl font-bold text-gray-900 mb-1">{{ category() | titlecase }}</h1>
        <p class="text-base text-gray-600 mb-6">
          {{ store.filteredProducts().length }} products found
        </p>
        <div class="responsive-grid">
          @for (product of store.filteredProducts(); track product.id) {
          <app-product-card [product]="product" (click)="store.addToCart(product)">
            <app-toggle-wishlist-button
              class="!absolute z-10 top-3 right-3 w-10 h-10 rounded-full"
              [product]="product"
              [style.view-transition-name]="'wishlist-button-' + product.id"
            />
          </app-product-card>
          }
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: ``,
})
export default class ProductsGrid {
  // url parameter
  category = input<string>('all');
  // products = signal<Product[]>(productData);
  // COMPUTED
  // filteredProducts = computed(() => {
  //   if (this.category() === 'all') return this.products();
  //   return this.products().filter((p) => p.category === this.category().toLowerCase());
  // });

  // STORE
  store = inject(EcommerceStore);

  constructor() {
    this.store.setCategory(this.category);
  }

  categories = signal<string[]>(['all', 'electronics', 'clothing', 'home', 'accessories']);
}
