// React ka StrictMode development mein kuch masail jaldi dhoondhne mein madad karta hai.
import { StrictMode } from 'react'
// HTML page ke root element mein React app render karne ke liye helper hai.
import { createRoot } from 'react-dom/client'
// Bootstrap ke ready-made styles aur interactive JavaScript load karta hai.
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// Project ke apne global styles load karta hai.
import './index.css'
// Routes ko React app ke andar chalane wala provider import karta hai.
import { RouterProvider } from 'react-router-dom'
// Website ke URL routes import karta hai.
import router from './routing.jsx'

// HTML mein root node dhoondh kar usmein React application mount karta hai.
createRoot(document.getElementById('root')).render(
  // StrictMode app ke components ko development checks ke andar chalata hai.
  <StrictMode>
    {/* URL ke mutabiq page dikhane ke liye router provide karta hai. */}
    <RouterProvider router={router} />
  </StrictMode>,
)