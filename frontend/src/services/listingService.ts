import axios from 'axios'
import type { Listing , CreateListingRequest} from '../types/Listing'

export const getListings = async (): Promise<Listing[]> => {
  const response = await axios.get(
    'http://localhost:3001/api/listings'
  )

  return response.data
}

export const getListingById = async (
  id: number
): Promise<Listing> => {
  const response = await axios.get(
    `http://localhost:3001/api/listings/${id}`
  )
  return response.data
}

export const createListing = async (
  formData: FormData
): Promise<Listing> => {
  const token = localStorage.getItem('token')

  const response = await axios.post(
    'http://localhost:3001/api/listings',
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return response.data
}
export const updateListing = async (
  id: number,
  formData: FormData
): Promise<Listing> => {
  const token = localStorage.getItem('token')

  const response = await axios.put(
    `http://localhost:3001/api/listings/${id}`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return response.data
}

export const deleteListing = async (
  id: number
): Promise<void> => {
  const token = localStorage.getItem('token')

  await axios.delete(
    `http://localhost:3001/api/listings/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )
}

export const getMyListings = async () => {
  const token = localStorage.getItem('token')

  const response = await axios.get(
    'http://localhost:3001/api/listings/my-listings',
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return response.data
}