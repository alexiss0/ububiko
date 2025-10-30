"use client"
import { create } from 'zustand'

type Product = any

type State = {
  products: Product[]
  setProducts: (p: Product[]) => void
}

export const useProductStore = create<State>((set)=> ({
  products: [],
  setProducts: (p)=> set({ products: p })
}))
