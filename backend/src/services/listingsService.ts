import { pool } from '../db/pool.js'
import type { CreateListingRequest, Listing } from '../types/Listings.js'

export const addListing = async (
  listing: CreateListingRequest
): Promise<Listing> => {

  const result = await pool.query(
    `
    INSERT INTO listings
    (
      title,
      description,
      category,
      condition,
      price,
      city,
      image_url,
      user_id
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING *
    `,
    [
      listing.title,
      listing.description,
      listing.category,
      listing.condition,
      listing.price,
      listing.city,
      listing.image_url,
      listing.user_id
    ]
  )

  return result.rows[0]
}

export const getListings = async () => {

  const result = await pool.query(
    'SELECT * FROM listings'
  )

  return result.rows
}

export const getById = async (
  id: number
) => {
  const result = await pool.query(
    `
    SELECT *
    FROM listings
    WHERE id = $1
    `,
    [id]
  )

  return result.rows[0]
}

export const updateListing = async (
  id: number,
  listing: CreateListingRequest
) => {
  const result = await pool.query(
    `
    UPDATE listings
    SET
      title = $1,
      description = $2,
      category = $3,
      condition = $4,
      price = $5,
      city = $6,
      image_url = $7
    WHERE id = $8
    RETURNING *
    `,
    [
      listing.title,
      listing.description,
      listing.category,
      listing.condition,
      listing.price,
      listing.city,
      listing.image_url,
      id
    ]
  )
  return result.rows[0]
}

export const deleteListing = async (
  id: number
) => {
  const result = await pool.query(
    `
    DELETE FROM listings
    WHERE id = $1
    RETURNING *
    `,
    [id]
  )
  return result.rows[0]
}

export const getListingsByUserId = async (
  userId: number
) => {
  const result = await pool.query(
    `
    SELECT *
    FROM listings
    WHERE user_id = $1
    ORDER BY created_at DESC
    `,
    [userId]
  )

  return result.rows
}
