import type { Request, Response } from 'express'
import { getListings, addListing, 
  getById, updateListing, 
  deleteListing, getListingsByUserId } 
  from '../services/listingsService.js'

export const fetchListings =
  async (
    _req: Request,
    res: Response
  ) => {

    const listings =
      await getListings()

    res.json(listings)
}

export const getListingById = async (
  req: Request,
  res: Response
) => {
  const listing = await getById(
    Number(req.params.id)
  )
  res.json(listing)
}

export const createListing = async (
  req: Request,
  res: Response
) => {
  const imageUrl = req.file
    ? `/uploads/${req.file.filename}`
    : ''

  const listing = await addListing({
    ...req.body,
    image_url: imageUrl,
    user_id: req.user!.id
  })

  res.status(201).json(listing)
}

export const editListing = async (
  req: Request,
  res: Response
) => {
  const currentListing = await getById(
    Number(req.params.id)
  )

  if (!currentListing) {
    return res.sendStatus(404)
  }

  if (
    currentListing.user_id !== req.user?.id &&
    req.user?.role !== 'admin'
  ) {
    return res.sendStatus(403)
  }

  const imageUrl = req.file
    ? `/uploads/${req.file.filename}`
    : currentListing.image_url

  const listing = await updateListing(
    Number(req.params.id),
    {
      ...req.body,
      image_url: imageUrl
    }
  )

  res.json(listing)
}

export const removeListing = async (
  req: Request,
  res: Response
) => {
  const listing = await getById(
    Number(req.params.id)
  )

  if (!listing) {
    return res.sendStatus(404)
  }

  if (
    listing.user_id !== req.user?.id &&
    req.user?.role !== 'admin'
  ) {
    return res.sendStatus(403)
  }
  const deletedListing = await deleteListing(
    Number(req.params.id)
  )

  res.json(deletedListing)
}

export const getMyListings = async (
  req: Request,
  res: Response
) => {
  const listings =
    await getListingsByUserId(
      req.user!.id
    )

  res.json(listings)
}