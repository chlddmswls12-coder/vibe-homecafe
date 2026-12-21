import '../styles/ProductList.css'
import ProductCard from './ProductCard.jsx'

// 제목과 상품 목록을 받아 card grid 로 보여 준다. 메인의 '베스트', '신상품' 영역에서 쓴다.
// id="product-list" 를 받은 영역으로 hero banner 의 '상품 보러 가기' 버튼이 이동한다.
function ProductList({ id, title, products }) {
  const titleId = `${id}-title`

  return (
    <section id={id} className="section product-list" aria-labelledby={titleId}>
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
      <div className="product-list__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductList
