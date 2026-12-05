import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { PageLayout } from './components/layout/PageLayout'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Events = lazy(() => import('./pages/Events'))
const EventDetails = lazy(() => import('./pages/EventDetails'))
const Meetings = lazy(() => import('./pages/Meetings'))
const Impact = lazy(() => import('./pages/Impact'))
const Leadership = lazy(() => import('./pages/Leadership'))
const Partnerships = lazy(() => import('./pages/Partnerships'))
const Join = lazy(() => import('./pages/Join'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
        <Routes>
          <Route element={<PageLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="events" element={<Events />} />
            <Route path="events/:slug" element={<EventDetails />} />
            <Route path="meetings" element={<Meetings />} />
            <Route path="impact" element={<Impact />} />
            <Route path="leadership" element={<Leadership />} />
            <Route path="partnerships" element={<Partnerships />} />
            <Route path="join" element={<Join />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
