export interface CreateMessageRequest {
  listing_id: number
  receiver_id: number
  message: string
}

export interface Message {
  id: number
  listing_id: number
  sender_id: number
  receiver_id: number
  message: string
  created_at: string
  is_read: boolean

  sender_name: string
  listing_title: string
}
