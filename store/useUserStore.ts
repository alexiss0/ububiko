"use client"
import { create } from 'zustand'

type User = { _id: string; name: string; email: string; role: 'admin'|'employee' } | null

type State = {
  user: User
  setUser: (u: User) => void
}

export const useUserStore = create<State>((set)=> ({
  user: null,
  setUser: (u)=> set({ user: u })
}))
