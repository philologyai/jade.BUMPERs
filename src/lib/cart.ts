import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SlipItem = {
  id: string;
  kind: "domain" | "plan";
  title: string;
  note: string;
  price: number;
  cadence: "yr" | "mo";
};

type SlipState = {
  items: SlipItem[];
  open: boolean;
  receipt: string | null;
  add: (item: SlipItem) => void;
  remove: (id: string) => void;
  setOpen: (open: boolean) => void;
  place: () => void;
  clearReceipt: () => void;
};

export const useSlip = create<SlipState>()(
  persist(
    (set, get) => ({
      items: [],
      open: false,
      receipt: null,
      add: (item) => {
        const items = get().items.some((row) => row.id === item.id)
          ? get().items
          : [...get().items, item];
        set({ items, open: true, receipt: null });
      },
      remove: (id) => set({ items: get().items.filter((row) => row.id !== id) }),
      setOpen: (open) => set({ open }),
      place: () => {
        if (get().items.length === 0) return;
        const stamp = Date.now().toString(36).slice(-4).toUpperCase();
        set({ items: [], open: true, receipt: `ND-${stamp}` });
      },
      clearReceipt: () => set({ receipt: null, open: false }),
    }),
    { name: "needadot-slip", skipHydration: true },
  ),
);

export function slipTotal(items: SlipItem[]) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
