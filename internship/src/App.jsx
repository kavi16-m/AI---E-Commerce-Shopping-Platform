import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Page1 from './pages/page1'
import Page2 from './pages/page2'
import Page3 from './pages/page3'
import Page4 from './pages/page4'
import Users from './components/Users'

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const updatePath = () => setPath(window.location.pathname)
    window.addEventListener('popstate', updatePath)
    return () => window.removeEventListener('popstate', updatePath)
  }, [])

  const pages = {
    '/': <Home />,
    '/courses': <Page1 />,
    '/about': <Page2 />,
    '/students': <Page3 />,
    '/contact': <Page4 />,
    '/users': <Users />,
  }

  return (
    <>
      <Navbar />
      {pages[path] ?? <Home />}
    </>
  )
}

export default App
