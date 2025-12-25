import { Component } from '@angular/core';

@Component({
  selector: 'app-empty-wishlist',
  standalone: true,
  imports: [], // Add common modules like NgIf, NgFor, or RouterLink if needed
  template: ` <h2 class="text-2xl font-bold text-gray-900 mb-3">Your wishlist is empty</h2> `,
})
export class EmptyWishlistComponent {}
