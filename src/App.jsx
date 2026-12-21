import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import DaftarFilm from './pages/DaftarFilm'
import DetailFilm from './pages/DetailFilm'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="film" element={<DaftarFilm />} />
      <Route path="film/:id" element={<DetailFilm />} />
      <Route path="about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Route>,
  ),
)

function App() {
  return <RouterProvider router={router} />
}

export default App
