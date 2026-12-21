import '../styles/HeroBanner.css'

// 버튼을 누르면 이동할 위치 이름. 다음에 만들 상품 목록 영역에 id="product-list" 를 붙이면 된다.
const PRODUCT_LIST_ID = 'product-list'

// 배포 주소(base: /vibe-hankan/)에서도 보이도록 BASE_URL 을 붙인다.
const heroImage = `${import.meta.env.BASE_URL}images/temp/hero-1.svg`

function HeroBanner() {
  const handleClick = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    // 상품 목록이 아직 없으면 아무 일도 하지 않는다.
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero__inner">
        {/* 좁은 화면에서는 이 글자 상자에 반투명 바탕을 깔아 배경 그림과 겹쳐도 읽히게 한다 */}
        <div className="hero__content">
          <h1 className="hero__title">내 손 안의 홈카페 편집숍</h1>
          <p className="hero__desc">
            집에서 카페를 즐기고 싶은 사람을 위한, 언제 어디서나 둘러보는 홈카페 용품 편집숍
          </p>
          <button type="button" className="hero__button" onClick={handleClick}>
            상품 보러 가기
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
