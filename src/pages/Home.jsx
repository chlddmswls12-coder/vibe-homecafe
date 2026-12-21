import Header from '../components/Header.jsx'
import HeroBanner from '../components/HeroBanner.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import UsageGuide from '../components/UsageGuide.jsx'
import products from '../data/products.js'

// docs/brief.md 6번 메인 섹션 순서: GNB → hero 배너 → 카테고리 바로가기 → 베스트 → 신상품 → 이용 안내 → footer
// footer 는 모든 화면에 나오도록 App.jsx 에 있다.
const bestProducts = products.filter((product) => product.isBest)
const newProducts = products.filter((product) => product.isNew)

function Home() {
  return (
    <>
      <Header />
      <main className="home">
        <HeroBanner />
        <CategoryShortcut />
        <ProductList id="product-list" title="베스트" products={bestProducts} />
        <ProductList id="new-products" title="신상품" products={newProducts} />
        <UsageGuide />
      </main>
    </>
  )
}

export default Home
