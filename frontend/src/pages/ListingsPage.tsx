import ListingCard from '../components/ListingCard'
import type { Listing } from '../types/Listing'
import { useState } from 'react'
import './ListingsPage.css'

interface ListingsPageProps {
  listings: Listing[]
}

export default function ListingsPage({
  listings
}: ListingsPageProps) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('newest')

  const filteredListings = listings.filter(listing => {
    const query = search.toLowerCase()  

    const matchesSearch =
      listing.title.toLowerCase().includes(query) ||
      listing.description.toLowerCase().includes(query) ||
      listing.city.toLowerCase().includes(query) ||
      listing.category.toLowerCase().includes(query)

    const matchesCategory =
      selectedCategory === 'All' ||
      listing.category === selectedCategory

    return matchesSearch && matchesCategory
  })
  const sortedListings =
  [...filteredListings].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.price - b.price
    }

    if (sortBy === 'price-desc') {
      return b.price - a.price
    }

    return b.id - a.id
  })
  return (
    <div className="page-container">
      <div className="filters">
        <input
          className="search-input"
          type="text"
          placeholder="Search listings..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          className="category-filter"
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Vehicles">Vehicles</option>
          <option value="Home">Home</option>
          <option value="Sports">Sports</option>
          <option value="Clothing">Clothing</option>
        </select>
        <select
          className="sort-select"
          value={sortBy}
          onChange={e =>
            setSortBy(e.target.value)
          }
        >
          <option value="newest">
            Newest
          </option>

          <option value="price-asc">
            Price ↑
          </option>

          <option value="price-desc">
            Price ↓
          </option>
        </select>
      </div>
      <div className="listings-grid">
        {filteredListings.length === 0 ? (
          <div className="empty-state">
            <h3>No listings found</h3>
            <p>Try another search term.</p>
          </div>
        ) : (
          sortedListings.map(listing => (
            <ListingCard
              key={listing.id}
              listing={listing}
            />
          ))
        )}
      </div>
    </div>
  )
}