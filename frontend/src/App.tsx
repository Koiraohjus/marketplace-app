import { Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import ListingsPage from './pages/ListingsPage'
import CreateListingPage from './pages/CreateListingPage'
import EditListingPage from './pages/EditListingPage'
import ListingDetailsPage from './pages/ListingDetailsPage'
import LoginPage from './pages/LoginPage'
import { getListings } from './services/listingService'
import type { Listing } from './types/Listing'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RegisterPage from './pages/RegisterPage'
import MyListingsPage from './pages/MyListings'
import MessagesPage from './pages/MessagesPage'
import './App.css'

function App() {
  const [listings, setListings] = useState<Listing[]>([])

  const fetchListings = async () => {
    const data = await getListings()
    setListings(data)
  }
  useEffect(() => {
    fetchListings()
  }, [])
  const [currentUser, setCurrentUser] = useState(
  JSON.parse(localStorage.getItem('user') ?? 'null')
)
  return (
    <div className="app">
    <Navbar 
      currentUser={currentUser}
      setCurrentUser={setCurrentUser}
    />
     
    <main className="content">
    <Routes>
      <Route path="/" element={<ListingsPage listings={listings} />} />
      <Route path="/create" element={<CreateListingPage onCreated={fetchListings} />} />
      <Route path="/listing/:id" element={<ListingDetailsPage onDeleted={fetchListings}/>} />
      <Route path="/listing/:id/edit" element={<EditListingPage onUpdated={fetchListings}/>}/>
      <Route path="/login" element={<LoginPage setCurrentUser={setCurrentUser}/>}/>
      <Route path="/register" element={<RegisterPage/>} />
      <Route path="/my-listings" element={<MyListingsPage />}/>
      <Route path="/messages" element={<MessagesPage />}
/>
    </Routes>
    </main>
    <Footer />
    </div>
    )
}

export default App