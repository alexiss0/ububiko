"use client"
import { create } from 'zustand'

type Sale = any

type State = {
  sales: Sale[]
  setSales: (s: Sale[]) => void
}

export const useSalesStore = create<State>((set)=> ({
  sales: [],
  setSales: (s)=> set({ sales: s })
}))
