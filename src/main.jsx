import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css' 
import GithubProfile from './GithubProfile'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GithubProfile/>
  </StrictMode>,
)
