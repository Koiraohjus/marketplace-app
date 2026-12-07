import axios from 'axios'

export const sendMessage = async (
  listingId: number,
  receiverId: number,
  message: string
) => {
  const token = localStorage.getItem('token')

  const response = await axios.post(
    'http://localhost:3001/api/messages',
    {
      listing_id: listingId,
      receiver_id: receiverId,
      message
    },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return response.data
}

export const getMyMessages = async () => {
  const token = localStorage.getItem('token')

  const response = await axios.get(
    'http://localhost:3001/api/messages',
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return response.data
}

export const getUnreadMessageCount = async () => {
  const token = localStorage.getItem('token')
  const response = await axios.get(
    'http://localhost:3001/api/messages/unread-count',
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )
  return response.data
}

export const markMessagesAsRead =
  async () => {
    const token =
      localStorage.getItem('token')

    await axios.patch(
      'http://localhost:3001/api/messages/read',
      {},
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    )
  }