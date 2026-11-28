"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import toast from "react-hot-toast";
import { api, getErrorMessage } from "@/lib/api";
import { CURRENCY } from "@/lib/constants";
import type { Product, User } from "@/types";

interface AppContextValue {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  isSeller: boolean;
  setIsSeller: React.Dispatch<React.SetStateAction<boolean>>;
  isAuthLoading: boolean;
  showUserLogin: boolean;
  setShowUserLogin: React.Dispatch<React.SetStateAction<boolean>>;
  products: Product[];
  isLoadingProducts: boolean;
  currency: string;
  cartItems: Record<string, number>;
  setCartItems: React.Dispatch<React.SetStateAction<Record<string, number>>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  fetchUser: () => Promise<void>;
  fetchSeller: () => Promise<void>;
  logoutUser: () => Promise<boolean>;
  logoutSeller: () => Promise<boolean>;
  fetchProducts: () => Promise<void>;
  syncCartWithDB: (newCartItems: Record<string, number>) => Promise<void>;
  addToCart: (itemId: string) => void;
  updateCartItem: (itemId: string, quantity: number) => void;
  minusFromCart: (itemId: string) => void;
  deleteFromCart: (itemId: string) => void;
  getCartCount: () => number;
  getCartAmount: () => number;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isSeller, setIsSeller] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [cartItems, setCartItems] = useState<Record<string, number>>({});
  const [searchQuery, setSearchQuery] = useState("");

  const fetchSeller = useCallback(async () => {
    try {
      const { data } = await api.get("/api/seller/is-auth");
      setIsSeller(Boolean(data.success));
    } catch {
      setIsSeller(false);
    }
  }, []);

  const fetchUser = useCallback(async () => {
    try {
      const { data } = await api.get("/api/user/is-auth");
      if (data.success && data.user) {
        setUser(data.user);
        setCartItems(data.user.cartItems || {});
      } else {
        setUser(null);
        setCartItems({});
      }
    } catch {
      setUser(null);
      setCartItems({});
    }
  }, []);

  const logoutUser = useCallback(async () => {
    try {
      const { data } = await api.post("/api/user/logout");
      if (data.success) {
        setUser(null);
        setCartItems({});
        setSearchQuery("");
        setShowUserLogin(false);
        toast.success(data.message || "Logged out");
        return true;
      }
      toast.error(data.message || "Failed to log out");
      return false;
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to log out"));
      return false;
    }
  }, []);

  const logoutSeller = useCallback(async () => {
    try {
      const { data } = await api.post("/api/seller/logout");
      if (data.success) {
        setIsSeller(false);
        toast.success(data.message || "Logged out");
        return true;
      }
      toast.error(data.message || "Failed to log out");
      return false;
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to log out"));
      return false;
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoadingProducts(true);
      const { data } = await api.get("/api/product/list");
      if (data.success) {
        setProducts(data.products || []);
      }
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to load products"));
    } finally {
      setIsLoadingProducts(false);
    }
  }, []);

  const syncCartWithDB = useCallback(
    async (newCartItems: Record<string, number>) => {
      if (!user) return;
      try {
        const { data } = await api.post("/api/cart/update", {
          cartItems: newCartItems,
        });
        if (!data.success) {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(getErrorMessage(error, "Failed to sync cart"));
      }
    },
    [user]
  );

  const addToCart = useCallback(
    (itemId: string) => {
      if (isSeller) {
        toast.error("Please log out of the Seller Portal to shop as a customer");
        return;
      }
      if (!user) {
        toast.error("Please sign in to add items to your cart");
        setShowUserLogin(true);
        return;
      }
      const cartData = structuredClone(cartItems);
      cartData[itemId] = (cartData[itemId] || 0) + 1;
      setCartItems(cartData);
      toast.success("Added to cart");
      void syncCartWithDB(cartData);
    },
    [isSeller, user, cartItems, syncCartWithDB]
  );

  const updateCartItem = useCallback(
    (itemId: string, quantity: number) => {
      const cartData = structuredClone(cartItems);
      if (quantity <= 0) {
        delete cartData[itemId];
      } else {
        cartData[itemId] = quantity;
      }
      setCartItems(cartData);
      toast.success("Cart updated");
      void syncCartWithDB(cartData);
    },
    [cartItems, syncCartWithDB]
  );

  const minusFromCart = useCallback(
    (itemId: string) => {
      const cartData = structuredClone(cartItems);
      if (cartData[itemId]) {
        cartData[itemId] -= 1;
        if (cartData[itemId] <= 0) {
          delete cartData[itemId];
        }
      }
      setCartItems(cartData);
      toast.success("Removed from cart");
      void syncCartWithDB(cartData);
    },
    [cartItems, syncCartWithDB]
  );

  const deleteFromCart = useCallback(
    (itemId: string) => {
      const cartData = structuredClone(cartItems);
      if (cartData[itemId]) {
        delete cartData[itemId];
      }
      setCartItems(cartData);
      toast.success("Removed item from cart");
      void syncCartWithDB(cartData);
    },
    [cartItems, syncCartWithDB]
  );

  const getCartCount = useCallback(() => {
    return Object.values(cartItems).reduce((acc, count) => acc + count, 0);
  }, [cartItems]);

  const getCartAmount = useCallback(() => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find((product) => product._id === itemId);
      if (cartItems[itemId] > 0 && itemInfo) {
        totalAmount += itemInfo.offerPrice * cartItems[itemId];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  }, [cartItems, products]);

  useEffect(() => {
    let active = true;
    const initAuth = async () => {
      await Promise.allSettled([fetchUser(), fetchSeller()]);
      if (active) {
        setIsAuthLoading(false);
      }
    };
    void initAuth();
    void fetchProducts();
    return () => {
      active = false;
    };
  }, [fetchUser, fetchSeller, fetchProducts]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        isSeller,
        setIsSeller,
        isAuthLoading,
        showUserLogin,
        setShowUserLogin,
        products,
        isLoadingProducts,
        currency: CURRENCY,
        cartItems,
        setCartItems,
        searchQuery,
        setSearchQuery,
        fetchUser,
        fetchSeller,
        logoutUser,
        logoutSeller,
        fetchProducts,
        syncCartWithDB,
        addToCart,
        updateCartItem,
        minusFromCart,
        deleteFromCart,
        getCartCount,
        getCartAmount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return ctx;
}
