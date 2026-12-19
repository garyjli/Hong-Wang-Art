import { Outlet, useLocation } from 'react-router'
import Header from '../components/Header'

function MainLayout() {
  // Provides the current router location
  const location = useLocation()

  // If the user is on the gallery page, skip the 'page-fade-in' transition
  const isGallery = location.pathname.replace(/\/+$/, '') === '/gallery'

  return (
    <div
      key={location.key}
      className='relative min-h-svh flex flex-col gap-7'
    >
      {/*
        The key allows React to remount the Header component whenever
        the current router location changes. This includes remounting
        when navigating from a URL to the same URL. To only remount
        when the path explicitly changes, use 'location.pathname'.
      */}
      <Header overlay={location.pathname === '/'} />

      <div className={`pb-16 ${isGallery ? '' : 'page-fade-in'}`}>
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout
