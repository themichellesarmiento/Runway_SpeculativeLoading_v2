import type { Database } from "@/lib/supabase/types/database";

type Tables = Database["public"]["Tables"];

export type Product = Tables["Product"]["Row"];
export type CartItem = Tables["CartItem"]["Row"];
export type Order = Tables["Order"]["Row"];
export type OrderItem = Tables["OrderItem"]["Row"];
export type CartItemWithProduct = CartItem & { product: Product };