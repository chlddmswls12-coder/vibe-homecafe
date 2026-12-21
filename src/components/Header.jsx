import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Header.css'

// docs/brief.md 7번 GNB 기준. 아직 화면이 없어서 로고를 뺀 모든 메뉴는 눌러도 이동하지 않는 버튼이다.
const utilMenus = ['로그인', '회원가입', '마이페이지', '고객센터']
const categoryMenus = ['그릇·식기류', '패브릭', '주방 일회용품', '데코류']

// 이만큼(px) 내려가면 위 작은 줄(유틸 메뉴)을 숨기고 그림자를 넣는다
const SCROLL_LIMIT = 40
// 휴대폰 화면 기준 (767px 이하)
const MOBILE_QUERY = '(max-width: 767px)'

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <line x1="16" y1="16" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)

  // 스크롤 위치를 보고 유틸 메뉴 숨김 + 그림자 여부를 정한다
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_LIMIT)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 메뉴(drawer)가 열려 있는 동안: 뒤 화면 스크롤 막기, Esc 로 닫기, 넓은 화면이 되면 닫기
  useEffect(() => {
    if (!isMenuOpen) return undefined

    const menuButton = menuButtonRef.current
    closeButtonRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    const mobileQuery = window.matchMedia(MOBILE_QUERY)
    const handleResize = () => {
      if (!mobileQuery.matches) setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    mobileQuery.addEventListener('change', handleResize)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
      mobileQuery.removeEventListener('change', handleResize)
      // 닫히면 햄버거 버튼으로 초점을 돌려준다
      menuButton?.focus()
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={`header${isScrolled ? ' header--scrolled' : ''}`}>
      {/* 위 작은 줄: 스크롤을 내리면 접혀서 숨는다 */}
      <div className="header__util-wrap" inert={isScrolled}>
        <div className="header__util">
          <ul className="header__util-list">
            {utilMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="header__util-link">
                  {menu}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="header__main">
        {/* 로고: 메인 화면으로 가고, 이미 메인이면 맨 위로 올라간다 */}
        <Link to="/" className="header__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          홈카페로그
        </Link>

        <nav className="header__nav" aria-label="카테고리">
          <ul className="header__nav-list">
            {categoryMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="header__nav-link">
                  {menu}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__icons">
          <button type="button" className="header__icon" aria-label="검색">
            <SearchIcon />
          </button>
          <button type="button" className="header__icon" aria-label="찜 0개">
            <HeartIcon />
            <span className="header__badge">0</span>
          </button>
          <button type="button" className="header__icon" aria-label="장바구니 0개">
            <CartIcon />
            <span className="header__badge">0</span>
          </button>
          {/* 휴대폰에서만 보이는 햄버거 버튼 */}
          <button
            type="button"
            ref={menuButtonRef}
            className="header__icon header__menu-button"
            aria-label="메뉴 열기"
            aria-expanded={isMenuOpen}
            aria-controls="header-drawer"
            onClick={() => setIsMenuOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* 휴대폰 메뉴: 어두운 바깥(drawer 밖)이나 X 를 누르면 닫힌다 */}
      <div
        className={`header__backdrop${isMenuOpen ? ' is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
      <div
        id="header-drawer"
        className={`header__drawer${isMenuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="메뉴"
        inert={!isMenuOpen}
      >
        <div className="header__drawer-top">
          <button
            type="button"
            ref={closeButtonRef}
            className="header__icon header__drawer-close"
            aria-label="메뉴 닫기"
            onClick={closeMenu}
          >
            <CloseIcon />
          </button>
        </div>

        {/* 위: 카테고리 메뉴 */}
        <nav aria-label="카테고리">
          <ul className="header__drawer-category">
            {categoryMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="header__drawer-category-link">
                  {menu}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* 아래: 유틸 메뉴 */}
        <ul className="header__drawer-util">
          {utilMenus.map((menu) => (
            <li key={menu}>
              <button type="button" className="header__drawer-util-link">
                {menu}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Header
