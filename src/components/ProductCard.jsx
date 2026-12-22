import { useRef, useState } from 'react'
import ProductModal from './ProductModal.jsx'

const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`

// 상품 card 하나: 이미지, 상품명, 가격(할인 중이면 정가에 줄을 긋고 할인가). 누르면 상세 정보 modal 이 열린다.
function ProductCard({ product }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const openButtonRef = useRef(null)

  // 배포 주소(base: /vibe-homecafe/)에서도 보이도록 BASE_URL 을 붙인다.
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`
  const hasSale = product.salePrice != null && product.salePrice < product.price

  return (
    <article className="product-card">
      <div className="product-card__image">
        <img src={imageSrc} alt={product.name} loading="lazy" />
      </div>
      <h3 className="product-card__name">
        {/* 버튼의 누르는 영역을 CSS 로 card 전체에 펼친다. 키보드(Tab, Enter)로도 열 수 있다 */}
        <button
          type="button"
          ref={openButtonRef}
          className="product-card__button"
          aria-haspopup="dialog"
          onClick={() => setIsModalOpen(true)}
        >
          {product.name}
        </button>
      </h3>
      <p className="product-card__price">
        {hasSale && <del className="product-card__original-price">{formatPrice(product.price)}</del>}
        {formatPrice(hasSale ? product.salePrice : product.price)}
      </p>

      {isModalOpen && (
        <ProductModal product={product} onClose={() => setIsModalOpen(false)} returnFocusRef={openButtonRef} />
      )}
    </article>
  )
}

export default ProductCard
