// React Router ka provider import karta hai, jo app mein pages/routes control karta hai.
import { RouterProvider } from 'react-router-dom';
// Project ke tamam page routes yahan se import hote hain.
import router from './routing.jsx';

// App ka root component router ko poori website ke liye active karta hai.
function App() {
  // Har URL ke mutabiq sahi page component dikhata hai.
  return <RouterProvider router={router} />;
}

// Root app component ko entry file ke liye export karta hai.
export default App;