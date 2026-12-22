import { useEffect, useRef, useState } from 'react'
import '../styles/HeroBanner.css'

// 버튼을 누르면 이동할 위치 이름. 메인의 '베스트' 영역에 id="product-list" 가 붙어 있다.
const PRODUCT_LIST_ID = 'product-list'

// 배포 주소(base: /vibe-homecafe/)에서도 보이도록 BASE_URL 을 붙인다.
const imagePath = (name) => `${import.meta.env.BASE_URL}images/hero/${name}`

// 슬라이드 3장. title 은 줄 단위로 나눠 두고 화면에서 줄바꿈한다.
const slides = [
  {
    image: imagePath('hero1.webp'),
    title: ['가장 가까운 카페,', '나의 공간'],
    desc: '일상에 작은 여유를 더하는 홈카페 아이템을 만나보세요.',
    button: '홈카페 둘러보기',
  },
  {
    image: imagePath('hero2.webp'),
    title: ['취향을 담은', '일상의 한 잔'],
    desc: '컵부터 커피용품까지, 나만의 홈카페를 완성하는 셀렉션.',
    button: '컬렉션 만나보기',
  },
  {
    image: imagePath('hero3.webp'),
    title: ['평범한 하루를', '조금 더 특별하게'],
    desc: '좋아하는 물건으로 채워가는 기분 좋은 일상.',
    button: '취향 발견하기',
  },
]

const AUTOPLAY_DELAY = 4000 // 4초마다 다음 장
const SWIPE_DISTANCE = 50 // 손가락을 이만큼(px) 이상 밀면 넘긴다

// 컴퓨터 설정의 '움직임 줄이기'가 켜져 있는지 알려 준다. 설정을 바꾸면 바로 반영된다.
function usePrefersReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const handleChange = () => setReduced(media.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  return reduced
}

function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const touchStartX = useRef(null)

  const goTo = (index) => setCurrent((index + slides.length) % slides.length)
  const goPrev = () => goTo(current - 1)
  const goNext = () => goTo(current + 1)

  // autoplay: 마우스를 올렸을 때와 '움직임 줄이기'를 켠 사람에게는 멈춘다.
  // 장이 바뀔 때마다 다시 4초를 센다.
  useEffect(() => {
    if (isPaused || reducedMotion) return undefined
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, AUTOPLAY_DELAY)
    return () => clearTimeout(timer)
  }, [current, isPaused, reducedMotion])

  // 휴대폰 swipe: 왼쪽으로 밀면 다음 장, 오른쪽으로 밀면 이전 장
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (distance <= -SWIPE_DISTANCE) goNext()
    else if (distance >= SWIPE_DISTANCE) goPrev()
  }

  // 각 슬라이드 버튼: 상품 목록으로 부드럽게 이동
  const handleButtonClick = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="홈카페로그 소개"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 페이지의 큰 제목. 화면에는 숨기고 화면 읽기 프로그램만 읽는다 */}
      <h1 className="hero__page-title">홈카페로그 — 내 손 안의 홈카페 편집숍</h1>

      {/* 슬라이드를 한 자리에 겹쳐 두고, 지금 장만 fade 로 나타나게 한다 */}
      <div className="hero__track">
        {slides.map((slide, index) => {
          const isActive = index === current
          return (
            <div
              key={slide.image}
              className={`hero__slide${isActive ? ' hero__slide--active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slides.length}장 중 ${index + 1}장`}
              aria-hidden={!isActive}
              inert={!isActive}
            >
              <div className="hero__inner">
                <div className="hero__content">
                  <h2 className="hero__title">
                    {slide.title[0]}
                    <br />
                    {slide.title[1]}
                  </h2>
                  <p className="hero__desc">{slide.desc}</p>
                  <button type="button" className="hero__button" onClick={handleButtonClick}>
                    {slide.button}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* 양쪽 prev / next 버튼 (휴대폰에서는 CSS 로 숨긴다) */}
      <button type="button" className="hero__arrow hero__arrow--prev" onClick={goPrev} aria-label="이전 슬라이드">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button type="button" className="hero__arrow hero__arrow--next" onClick={goNext} aria-label="다음 슬라이드">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* 아래 가운데 점 indicator: 누르면 그 장으로 */}
      <div className="hero__dots">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={`hero__dot${index === current ? ' hero__dot--active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`${index + 1}번째 슬라이드 보기`}
            aria-current={index === current}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroBanner
