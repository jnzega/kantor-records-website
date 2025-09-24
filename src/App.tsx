import { Routes, Route } from 'react-router'
import './App.css'

/* Components */
// Pages Guest
import Home from './pages/guest/Home'
import Project from './pages/guest/Project'
import Service from './pages/guest/Service'
import About from './pages/guest/About'
import Contact from './pages/guest/Contact'
import Recording from './pages/guest/sub-page_service/Recording'
import Mixing from './pages/guest/sub-page_service/Mixing'
import Producing from './pages/guest/sub-page_service/Producing'
import Distributing from './pages/guest/sub-page_service/Distributing'

// Layouts
import DefaultLayout from './components/layouts/DefaultLayout'

// Default
import PageNotFound from './pages/default/PageNotFound'

function App() {
  return (
    <Routes>
      <Route>
        <Route path='/' element={<DefaultLayout />}>
          <Route index element={<Home />} />
          <Route path="project" element={<Project />} />
          <Route path="service" element={<Service />} />
          <Route path="service/record" element={<Recording />} />
          <Route path="service/mix" element={<Mixing />} />
          <Route path="service/produce" element={<Producing />} />
          <Route path="service/distribute" element={<Distributing />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

        </Route>
        <Route path="*">
          <Route path=':query' element={<PageNotFound />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
