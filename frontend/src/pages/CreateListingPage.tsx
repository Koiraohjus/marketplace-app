import { useNavigate } from 'react-router-dom'
import CreateListingForm from '../components/CreateListingForm'

import './CreateListingPage.css'

interface CreateListingPageProps {
  onCreated: () => Promise<void>
}

export default function CreateListingPage({
  onCreated
}: CreateListingPageProps) {
  const navigate = useNavigate()

  const handleCreated = async () => {
    await onCreated()
    navigate('/')
  }

  return (
    <div className="create-page">
      <div className="create-page-card">
        <h1>Create Listing</h1>

        <CreateListingForm
          onCreated={handleCreated}
        />
      </div>
    </div>
  )
}