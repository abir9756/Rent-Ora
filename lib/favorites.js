"use client"

import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react"

import { authClient } from "@/lib/auth-client"
import {
  addFavorite as addFavoriteAction,
  deleteFavorite as deleteFavoriteAction,
  getFavorites,
} from "@/lib/action/allEquipment"

export const FAVORITES_KEY = "rentora:favorites"

const EMPTY_FAVORITES = []
const listeners = new Set()

let favorites = EMPTY_FAVORITES
let activeUserId = null
let loadedUserId = null
let loadingUserId = null

function normalizeFavorites(value) {
  if (!Array.isArray(value)) {
    return []
  }

  return Array.from(
    new Set(
      value
        .map((id) => (id == null ? "" : String(id)))
        .filter((id) => id.length > 0)
    )
  )
}

function getFavoriteEquipmentId(favorite) {
  if (typeof favorite === "string") {
    return favorite
  }

  return String(
    favorite?.equipmentId ?? favorite?.equipment?._id ?? favorite?._id ?? ""
  )
}

function emit() {
  listeners.forEach((listener) => listener())
}

function setFavorites(value) {
  const next = normalizeFavorites(value)

  if (
    next.length === favorites.length &&
    next.every((item, index) => item === favorites[index])
  ) {
    return
  }

  favorites = next
  emit()
}

function subscribe(callback) {
  listeners.add(callback)

  return () => {
    listeners.delete(callback)
  }
}

function getSnapshot() {
  return favorites
}

function getServerSnapshot() {
  return EMPTY_FAVORITES
}

function loadFavoritesFor(userId) {
  activeUserId = userId

  if (!userId) {
    loadedUserId = null
    loadingUserId = null
    setFavorites([])
    return
  }

  if (loadedUserId === userId || loadingUserId === userId) {
    return
  }

  if (loadedUserId !== userId) {
    loadedUserId = null
    setFavorites([])
  }

  loadingUserId = userId

  getFavorites()
    .then((result) => {
      if (activeUserId !== userId) {
        return
      }

      loadingUserId = null
      loadedUserId = userId
      setFavorites(
        (Array.isArray(result) ? result : [])
          .map(getFavoriteEquipmentId)
          .filter(Boolean)
      )
    })
    .catch(() => {
      if (activeUserId !== userId) {
        return
      }

      loadingUserId = null
    })
}

export function useFavorites() {
  const { data: session, isPending: sessionPending } = authClient.useSession()
  const favoritesSnapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
  const favoriteIds = useMemo(
    () => normalizeFavorites(favoritesSnapshot),
    [favoritesSnapshot]
  )

  const user = session?.user ?? null
  const userId = user?.role === "customer" ? user.id : null

  useEffect(() => {
    loadFavoritesFor(userId)
  }, [userId])

  const ready = !sessionPending && (userId ? loadedUserId === userId : true)

  const isFavorite = useCallback(
    (id) => favoriteIds.includes(String(id)),
    [favoriteIds]
  )

  const addFavorite = useCallback(
    async (id) => {
      const key = String(id)

      if (!userId) {
        return {
          ok: false,
          saved: false,
          error: "Sign in with a customer account to save favorites.",
        }
      }

      if (favorites.includes(key)) {
        return { ok: true, saved: true }
      }

      const previous = favorites
      setFavorites([key, ...favorites])

      try {
        await addFavoriteAction(key)
        loadedUserId = userId
        return { ok: true, saved: true }
      } catch (error) {
        setFavorites(previous)
        return {
          ok: false,
          saved: false,
          error: error?.message || "Could not save this equipment.",
        }
      }
    },
    [userId]
  )

  const removeFavorite = useCallback(
    async (id) => {
      const key = String(id)

      if (!userId) {
        return {
          ok: false,
          saved: false,
          error: "Sign in with a customer account to manage favorites.",
        }
      }

      const previous = favorites

      if (!previous.includes(key)) {
        return { ok: true, saved: false }
      }

      setFavorites(previous.filter((item) => item !== key))

      try {
        await deleteFavoriteAction(key)
        return { ok: true, saved: false }
      } catch (error) {
        setFavorites(previous)
        return {
          ok: false,
          saved: true,
          error: error?.message || "Could not remove this equipment.",
        }
      }
    },
    [userId]
  )

  const removeFavoriteLocal = useCallback((id) => {
    const key = String(id)
    setFavorites(favorites.filter((item) => item !== key))
  }, [])

  const toggleFavorite = useCallback(
    async (id) => {
      const key = String(id)

      return favorites.includes(key) ? removeFavorite(key) : addFavorite(key)
    },
    [addFavorite, removeFavorite]
  )

  const clearFavorites = useCallback(async () => {
    if (!userId) {
      return {
        ok: false,
        error: "Sign in with a customer account to manage favorites.",
      }
    }

    const previous = favorites

    if (previous.length === 0) {
      return { ok: true }
    }

    setFavorites([])

    const results = await Promise.allSettled(
      previous.map((id) => deleteFavoriteAction(id))
    )
    const failedIds = previous.filter(
      (id, index) => results[index]?.status === "rejected"
    )

    if (failedIds.length > 0) {
      setFavorites(failedIds)
      return {
        ok: false,
        error: "Some favorites could not be removed. Please try again.",
      }
    }

    return { ok: true }
  }, [userId])

  return {
    favorites: favoriteIds,
    ready,
    isFavorite,
    addFavorite,
    toggleFavorite,
    removeFavorite,
    removeFavoriteLocal,
    clearFavorites,
  }
}
