export interface Listing {
  id: number
  title: string
  description: string
  category: string
  condition: string
  price: number
  city: string
  image_url: string
  created_at: string
  user_id: number
}

export interface CreateListingRequest {
  title: string
  description: string
  category: string
  condition: string
  price: number
  city: string
  image_url: string
  user_id: number
}