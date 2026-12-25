import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { Outlet } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Outlet />
    <Footer />
  </StrictMode>,
)
