import { useSyncExternalStore } from 'react'
import { DEFAULT_PRODUCT_INDEX, products } from '../data/products'

type Listener = () => void

let index = DEFAULT_PRODUCT_INDEX
const listeners = new Set<Listener>()

export const productStore = {
  get: () => index,
  set(next: number) {
    const n = ((next % products.length) + products.length) % products.length
    if (n === index) return
    index = n
    listeners.forEach((l) => l())
  },
  setById(id: string) {
    const i = products.findIndex((p) => p.id === id)
    if (i >= 0) productStore.set(i)
  },
  subscribe(l: Listener) {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
}

export function useProductIndex() {
  return useSyncExternalStore(productStore.subscribe, productStore.get, productStore.get)
}
