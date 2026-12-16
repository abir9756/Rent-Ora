"use client"

import { useMemo, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { ChevronDown, MapPin, PackageSearch, Search } from "lucide-react"

import { EquipmentHero } from "@/components/all-equipment/equipment-hero"
import { FiltersPanel } from "@/components/all-equipment/filters-panel"
import { EquipmentListingCard } from "@/components/all-equipment/equipment-listing-card"
import { EquipmentToolbar } from "@/components/all-equipment/equipment-toolbar"
import { EquipmentPagination } from "@/components/all-equipment/equipment-pagination"
import { getCategoryMeta } from "@/components/all-equipment/equipment-utils"
import { isEquipmentApproved } from "@/lib/equipment-status"

const PAGE_SIZE = 6
const SORT_VALUES = ["recommended", "price-low", "price-high", "newest"]

const fallbackCategories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
]

export function AllEquipmentView({ equipment = [], failed = false }) {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const approvedEquipment = useMemo(
    () => equipment.filter((item) => isEquipmentApproved(item.status)),
    [equipment]
  )

  const priceLimit = useMemo(() => {
    const highest = approvedEquipment.reduce(
      (max, item) => Math.max(max, Number(item.rentalPrice) || 0),
      0
    )

    return Math.max(10000, Math.ceil(highest / 1000) * 1000)
  }, [approvedEquipment])

  // URL is the source of truth for search, filters, sorting and pagination.
  const urlSearch = searchParams.get("search") ?? ""
  const urlLocation = searchParams.get("location") ?? ""
  const urlCategoriesKey = searchParams.getAll("category").join("|")
  const urlRentalType = searchParams.get("rentalType") ?? ""
  const urlAvailable = searchParams.get("available") === "true"
  const urlSortParam = searchParams.get("sort")
  const sort = SORT_VALUES.includes(urlSortParam) ? urlSortParam : "recommended"

  const requestedPrice = Number(searchParams.get("maxPrice"))
  const appliedMaxPrice =
    searchParams.get("maxPrice") === null || !Number.isFinite(requestedPrice)
      ? priceLimit
      : Math.min(Math.max(requestedPrice, 0), priceLimit)

  const urlCategories = useMemo(
    () => (urlCategoriesKey ? urlCategoriesKey.split("|") : []),
    [urlCategoriesKey]
  )

  const urlFilters = useMemo(
    () => ({
      categories: urlCategories,
      rentalType: urlRentalType,
      maxPrice: appliedMaxPrice,
      availableOnly: urlAvailable,
    }),
    [urlCategories, urlRentalType, appliedMaxPrice, urlAvailable]
  )

  const filtersKey = `${urlCategoriesKey}|${urlRentalType}|${appliedMaxPrice}|${urlAvailable}`

  const [view, setView] = useState("grid")
  const [filtersOpen, setFiltersOpen] = useState(false)

  const categories = useMemo(() => {
    const counts = new Map()

    approvedEquipment.forEach((item) => {
      if (item.category) {
        counts.set(item.category, (counts.get(item.category) ?? 0) + 1)
      }
    })

    fallbackCategories.forEach((category) => {
      if (!counts.has(category)) {
        counts.set(category, 0)
      }
    })

    return Array.from(counts.entries()).map(([value, count]) => ({
      value,
      count,
      label: getCategoryMeta(value).label,
    }))
  }, [approvedEquipment])

  const locations = useMemo(
    () =>
      Array.from(
        new Set(approvedEquipment.map((item) => item.location).filter(Boolean))
      ).sort(),
    [approvedEquipment]
  )

  const filteredEquipment = useMemo(() => {
    const term = urlSearch.toLowerCase()

    const result = approvedEquipment.filter((item) => {
      const haystack =
        `${item.equipmentName ?? ""} ${item.brand ?? ""} ${item.category ?? ""}`.toLowerCase()

      if (term && !haystack.includes(term)) {
        return false
      }

      if (urlLocation && item.location !== urlLocation) {
        return false
      }

      if (urlCategories.length > 0 && !urlCategories.includes(item.category)) {
        return false
      }

      if (urlRentalType && item.rentalType !== urlRentalType) {
        return false
      }

      if (Number(item.rentalPrice) > appliedMaxPrice) {
        return false
      }

      if (urlAvailable && Number(item.availableQuantity) <= 0) {
        return false
      }

      return true
    })

    if (sort === "price-low") {
      result.sort((a, b) => Number(a.rentalPrice) - Number(b.rentalPrice))
    }

    if (sort === "price-high") {
      result.sort((a, b) => Number(b.rentalPrice) - Number(a.rentalPrice))
    }

    if (sort === "newest") {
      result.sort(
        (a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0)
      )
    }

    return result
  }, [
    approvedEquipment,
    urlSearch,
    urlLocation,
    urlCategories,
    urlRentalType,
    appliedMaxPrice,
    urlAvailable,
    sort,
  ])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEquipment.length / PAGE_SIZE)
  )
  const requestedPage = Number(searchParams.get("page") ?? 1)
  const currentPage = Math.min(
    Math.max(Number.isFinite(requestedPage) ? Math.floor(requestedPage) : 1, 1),
    totalPages
  )
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const visibleEquipment = filteredEquipment.slice(
    startIndex,
    startIndex + PAGE_SIZE
  )
  const shownFrom = filteredEquipment.length === 0 ? 0 : startIndex + 1
  const shownTo = Math.min(startIndex + PAGE_SIZE, filteredEquipment.length)

  const updateParams = (mutate, { replace = false } = {}) => {
    const params = new URLSearchParams(searchParams.toString())
    mutate(params)

    const queryString = params.toString()
    const href = queryString ? `${pathname}?${queryString}` : pathname
    const options = { scroll: false }

    if (replace) {
      router.replace(href, options)
    } else {
      router.push(href, options)
    }
  }

  const handleSearch = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const term = String(formData.get("search") ?? "").trim()
    const nextLocation = String(formData.get("location") ?? "")

    updateParams((params) => {
      if (term) {
        params.set("search", term)
      } else {
        params.delete("search")
      }

      if (nextLocation) {
        params.set("location", nextLocation)
      } else {
        params.delete("location")
      }

      params.delete("page")
    })
  }

  const handleSortChange = (value) => {
    updateParams((params) => {
      if (value === "recommended") {
        params.delete("sort")
      } else {
        params.set("sort", value)
      }

      params.delete("page")
    })
  }

  const handlePageChange = (value) => {
    updateParams((params) => {
      if (value <= 1) {
        params.delete("page")
      } else {
        params.set("page", String(value))
      }
    })
  }

  const handleApplyFilters = (nextFilters) => {
    updateParams((params) => {
      params.delete("category")
      nextFilters.categories.forEach((category) => {
        params.append("category", category)
      })

      if (nextFilters.rentalType) {
        params.set("rentalType", nextFilters.rentalType)
      } else {
        params.delete("rentalType")
      }

      if (nextFilters.maxPrice < priceLimit) {
        params.set("maxPrice", String(nextFilters.maxPrice))
      } else {
        params.delete("maxPrice")
      }

      if (nextFilters.availableOnly) {
        params.set("available", "true")
      } else {
        params.delete("available")
      }

      params.delete("page")
    })

    setFiltersOpen(false)
  }

  const handleResetFilters = () => {
    updateParams((params) => {
      ;["category", "rentalType", "maxPrice", "available", "page"].forEach(
        (key) => params.delete(key)
      )
    })
  }

  const handleResetAll = () => {
    router.push(pathname, { scroll: false })
  }

  return (
    <>
      <EquipmentHero />

      <div className="relative z-20 mx-auto -mt-7 w-full max-w-[1500px] px-5 md:px-8 lg:px-12">
        <form
          onSubmit={handleSearch}
          className="rentora-card flex flex-col gap-2 rounded-2xl p-2.5 md:flex-row md:items-center"
        >
          <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-[#0d1029]/70 px-3.5 py-2.5">
            <Search className="size-4 shrink-0 text-[#a78bfa]" />
            <input
              type="search"
              name="search"
              key={urlSearch}
              defaultValue={urlSearch}
              placeholder="Search equipment, brand or category..."
              className="w-full bg-transparent text-[12.5px] text-white outline-none placeholder:text-white/30"
            />
          </div>

          <div className="hidden h-8 w-px bg-white/10 md:block" />

          <div className="flex items-center gap-2.5 rounded-xl bg-[#0d1029]/70 px-3.5 py-2.5 md:w-[230px]">
            <MapPin className="size-4 shrink-0 text-[#a78bfa]" />
            <div className="relative flex-1">
              <select
                name="location"
                key={urlLocation}
                defaultValue={urlLocation}
                aria-label="Filter by location"
                className="w-full appearance-none bg-transparent pr-5 text-[12.5px] text-white outline-none"
              >
                <option value="" className="bg-[#12142e] text-white">
                  All Locations
                </option>
                {locations.map((item) => (
                  <option
                    key={item}
                    value={item}
                    className="bg-[#12142e] text-white"
                  >
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-0 size-3.5 -translate-y-1/2 text-white/40" />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-6 text-[12px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
          >
            <Search className="size-4" />
            Search
          </button>
        </form>
      </div>

      <section className="mx-auto w-full max-w-[1500px] px-5 pt-7 pb-10 md:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row">
          <aside className="hidden shrink-0 self-start lg:sticky lg:top-[92px] lg:block lg:w-[272px]">
            <FiltersPanel
              key={filtersKey}
              categories={categories}
              priceLimit={priceLimit}
              initialFilters={urlFilters}
              onApply={handleApplyFilters}
              onReset={handleResetFilters}
            />
          </aside>

          <div className="min-w-0 flex-1">
            <EquipmentToolbar
              total={filteredEquipment.length}
              sort={sort}
              onSortChange={handleSortChange}
              view={view}
              onViewChange={setView}
              onOpenFilters={() => setFiltersOpen((value) => !value)}
            />

            {filtersOpen ? (
              <div className="mt-4 lg:hidden">
                <FiltersPanel
                  key={filtersKey}
                  categories={categories}
                  priceLimit={priceLimit}
                  initialFilters={urlFilters}
                  onApply={handleApplyFilters}
                  onReset={handleResetFilters}
                  onClose={() => setFiltersOpen(false)}
                />
              </div>
            ) : null}

            {filteredEquipment.length > 0 ? (
              <div
                className={
                  view === "grid"
                    ? "mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    : "mt-4 grid gap-4"
                }
              >
                {visibleEquipment.map((item) => (
                  <EquipmentListingCard
                    key={item._id}
                    item={item}
                    view={view}
                  />
                ))}
              </div>
            ) : (
              <div className="rentora-card mt-4 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
                <span className="grid size-14 place-items-center rounded-full bg-[#7c3aed]/15 text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
                  <PackageSearch className="size-6" />
                </span>
                <h2 className="mt-4 text-[16px] font-semibold text-white">
                  No equipment found
                </h2>
                <p className="mt-1.5 max-w-sm text-[12px] leading-5 text-white/45">
                  {failed
                    ? "We couldn't load the equipment list right now. Please make sure the equipment API is running and refresh the page."
                    : "Try a different search term, location or price range to see more equipment."}
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="mt-5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-5 py-2.5 text-[11.5px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
                >
                  Clear all filters
                </button>
              </div>
            )}

            <EquipmentPagination
              page={currentPage}
              totalPages={totalPages}
              shownFrom={shownFrom}
              shownTo={shownTo}
              total={filteredEquipment.length}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </section>
    </>
  )
}
