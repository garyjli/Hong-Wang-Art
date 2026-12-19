import { Link, NavLink } from 'react-router'
import AnnouncementBar from './AnnouncementBar'
import shoppingCart from '../assets/shopping-cart.svg'
import user from '../assets/user.svg'
import search from '../assets/search.svg'

// Navigation text link styling
const textLink = `
  flex items-center text-[0.74rem] uppercase tracking-[0.2em] transition-opacity
  duration-250 ease-[ease] hover:opacity-60
`

function Header({ overlay = false }: { overlay?: boolean }) {
  return (
    <header className={`site-header ${overlay ? 'site-header--overlay' : 'border-b border-gray-200'}`}>
      <AnnouncementBar />

      {/* Header wrapper */}
      <div
        className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center py-4 px-12"
      >
        {/* Left group: logo */}
        <Link
          to='/'
          className="
            justify-self-start text-[1.3rem] uppercase text-center font-semibold tracking-[0.14em]
            transition-opacity duration-250 ease-[ease] hover:opacity-60
          "
        >
          <h3>Hong Wang</h3>
        </Link>

        {/* Middle group: navigation */}
        <nav>
          <ul className="flex items-center justify-center list-none m-0 p-0 gap-9">
            <li>
              <NavLink to="/" className={textLink}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/gallery" className={textLink}>
                Gallery
              </NavLink>
            </li>
            <li>
              <NavLink to="/info" className={textLink}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/login" className={textLink}>
                Shipping & Returns
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Right group: icons */}
        <nav className='justify-self-end'>
          <ul className="flex justify-center items-center list-none m-0 p-0 gap-5">
            <li>
              <NavLink to="/login">
                <img
                  className="w-5.5 h-5.5 transition-opacity duration-250 ease-[ease] hover:opacity-60"
                  src={user}
                  alt='Login'
                />
              </NavLink>
            </li>
            <li>
              <NavLink to="/">
                <img
                  className="w-5.5 h-5.5 transition-opacity duration-250 ease-[ease] hover:opacity-60"
                  src={search}
                  alt='Search'
                />
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart">
                <img
                  className="w-5.5 h-5.5 transition-opacity duration-250 ease-[ease] hover:opacity-60"
                  src={shoppingCart}
                  alt='Cart'
                />
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
