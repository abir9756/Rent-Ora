"use client"

import { useCallback, useMemo, useSyncExternalStore } from "react"

export const FAVORITES_KEY = "rentora:favorites"

const FAVORITES_EVENT = "rentora:favorites-changed"
const SERVER_SNAPSHOT = "[]"

function normalizeFavorites(value) {
  if (!Array.isArray(value)) {
    return []
  }

  return Array.from(
    new Set(value.filter((id) => typeof id === "string" && id.length > 0))
  )
}

function parseFavorites(raw) {
  try {
    return normalizeFavorites(JSON.parse(raw))
  } catch {
    return []
  }
}

export function readFavorites() {
  if (typeof window === "undefined") {
    return []
  }

  try {
    return parseFavorites(window.localStorage.getItem(FAVORITES_KEY) ?? "[]")
  } catch {
    return []
  }
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(FAVORITES_KEY) ?? SERVER_SNAPSHOT
  } catch {
    return SERVER_SNAPSHOT
  }
}

function getServerSnapshot() {
  return SERVER_SNAPSHOT
}

function subscribe(callback) {
  window.addEventListener(FAVORITES_EVENT, callback)
  window.addEventListener("storage", callback)

  return () => {
    window.removeEventListener(FAVORITES_EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

function subscribeToHydration() {
  return () => {}
}

function writeFavorites(favorites) {
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  } catch {
    return
  }

  window.dispatchEvent(new CustomEvent(FAVORITES_EVENT))
}

export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const favorites = useMemo(() => parseFavorites(raw), [raw])
  const ready = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false
  )

  const isFavorite = useCallback(
    (id) => favorites.includes(String(id)),
    [favorites]
  )

  const toggleFavorite = useCallback((id) => {
    const key = String(id)
    const current = readFavorites()
    const next = current.includes(key)
      ? current.filter((item) => item !== key)
      : [key, ...current]

    writeFavorites(next)
  }, [])

  const removeFavorite = useCallback((id) => {
    const key = String(id)
    writeFavorites(readFavorites().filter((item) => item !== key))
  }, [])

  const clearFavorites = useCallback(() => {
    writeFavorites([])
  }, [])

  return {
    favorites,
    ready,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearFavorites,
  }
}
