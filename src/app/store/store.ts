import { computed, inject } from '@angular/core';
import { productData } from '../models/data';
import { Product } from '../models/product';
import { CartItem } from '../models/cart';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { produce } from 'immer';
import { Toaster } from '../services/toaster';
import { MatDialog } from '@angular/material/dialog';
import { SignInDialog } from '../components/sign-in-dialog/sign-in-dialog';
import { SignInParams, SignUpParams, User } from '../models/user';
import { Router } from '@angular/router';
import { SignUpDialog } from '../components/sign-up-dialog/sign-up-dialog';
import { Order } from '../models/order';

export type EcommerceState = {
  loading: boolean;
  products: Product[];
  category: string;
  wishlistItems: Product[];
  cartItems: CartItem[];
  user: User | undefined;
  selectedProductId: string | undefined;
};

export const EcommerceStore = signalStore(
  {
    providedIn: 'root',
  },
  withState({
    loading: false,
    wishlistItems: [] as Product[],
    products: productData,
    category: 'all',
    cartItems: [] as CartItem[],
    user: undefined as User | undefined,
    selectedProductId: undefined,
  }),
  withComputed((store) => ({
    cartCount: computed(() => store.cartItems().length),
    wishlistCount: computed(() => store.wishlistItems().length),
    filteredProducts: computed(() => {
      if (store.category() === 'all') return store.products();
      return store.products().filter((p) => p.category === store.category().toLowerCase());
    }),
    selectedProduct: computed(() =>
      store.products().find((p) => p.id === store.selectedProductId())
    ),
  })),
  withMethods(
    (store, toaster = inject(Toaster), dialog = inject(MatDialog), router = inject(Router)) => ({
      setCategory: signalMethod<string>((category: string) => {
        patchState(store, { category });
      }),
      setProductId: signalMethod<string>((productId: string) => {
        patchState(store, { selectedProductId: productId });
      }),
      addToWishlist: (product: Product) => {
        const updatedWishlistItems = produce(store.wishlistItems(), (draft: Product[]) => {
          if (!draft.find((p: Product) => p.id === product.id)) {
            draft.push(product);
          }
        });
        patchState(store, { wishlistItems: updatedWishlistItems });
        toaster.success('Product added to wishlist');
      },
      removeWishList: (product: Product) => {
        patchState(store, {
          wishlistItems: store.wishlistItems().filter((p: Product) => p.id !== product.id),
        });
        toaster.success('Product removed to wishlist');
      },
      clearWishlist: () => {
        patchState(store, {
          wishlistItems: [],
        });
      },
      addToCart: (product: Product, quantity = 1) => {
        const existingItemIndex = store.cartItems().findIndex((i) => i.product.id === product.id);

        const updatedCartItems = produce(store.cartItems(), (draft) => {
          if (existingItemIndex !== -1) {
            draft[existingItemIndex].quantity += 1;
            return;
          }

          draft.push({ product, quantity });
        });

        patchState(store, { cartItems: updatedCartItems });
        toaster.success(existingItemIndex !== -1 ? 'Product added again' : 'Product added to cart');
      },
      setItemQuantity: (params: { productId: string; quantity: number }) => {
        const index = store.cartItems().findIndex((c) => c.product.id === params.productId);

        const updated = produce(store.cartItems(), (draft) => {
          draft[index].quantity = params.quantity;
        });

        patchState(store, { cartItems: updated });
      },
      addAllWishlistToCart: () => {
        const updatedCartItems = produce(store.cartItems(), (draft) => {
          store.wishlistItems().forEach((p) => {
            if (!draft.find((c) => c.product.id === p.id)) {
              draft.push({ product: p, quantity: 1 });
            }
          });
        });

        patchState(store, { cartItems: updatedCartItems, wishlistItems: [] });
      },
      moveToWishlist: (product: Product) => {
        const updatedCartItems = store.cartItems().filter((p) => p.product.id !== product.id);
        const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
          if (!draft.find((p) => p.id === product.id)) {
            draft.push(product);
          }
        });

        patchState(store, { cartItems: updatedCartItems, wishlistItems: updatedWishlistItems });
      },

      removeFromCart: (product: Product) => {
        patchState(store, {
          cartItems: store.cartItems().filter((c) => c.product.id !== product.id),
        });
      },

      proceedToCheckout: () => {
        if (!store.user()) {
          dialog.open(SignInDialog, {
            disableClose: true,
            data: {
              checkout: true,
            },
          });
          return;
        }

        router.navigate(['/checkout']);
      },

      signUp: (params: SignUpParams) => {
        const { name, email, password, dialogId, checkout } = params;
        patchState(store, {
          user: {
            id: 1,
            email,
            name,
            imageUrl: '',
          },
        });

        dialog.getDialogById(dialogId)?.close();

        if (checkout) {
          router.navigate(['/checkout']);
        }
      },

      signIn: (params: SignInParams) => {
        const { email, password, checkout, dialogId } = params;
        patchState(store, {
          user: {
            id: 1,
            email,
            name: 'Martin Orsag',
            imageUrl: '',
          },
        });

        dialog.getDialogById(dialogId)?.close();

        if (checkout) {
          router.navigate(['/checkout']);
        }
      },

      signOut: () => {
        patchState(store, { user: undefined });
      },

      placeOrder: async () => {
        patchState(store, { loading: true });

        const user = store.user();

        if (!user) {
          toaster.error('Please login.');
          patchState(store, { loading: false });
          return;
        }

        const order: Order = {
          id: crypto.randomUUID(),
          userId: user.id,
          total: Math.round(
            store.cartItems().reduce((acc, item) => acc + item.quantity * item.product.price, 0)
          ),
          items: store.cartItems(),
          paymentStatus: 'success',
        };

        await new Promise((resolve) => setTimeout(resolve, 1000));

        patchState(store, { loading: false, cartItems: [] });
        router.navigate(['order-success']);
      },
    })
  )
);
