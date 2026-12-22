import { useId, useLayoutEffect, useRef } from 'react'
import '../styles/ProductModal.css'

const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`

// 상품 상세 modal. 열려 있을 때만 화면에 그린다. (ProductCard 에서 사용)
// - onClose: 닫을 때 부르는 함수
// - returnFocusRef: 닫힌 뒤 키보드 초점을 돌려받을 요소(눌렀던 card)
// 브라우저 기본 <dialog> 를 써서, 열려 있는 동안 초점이 뒤 화면으로 가지 않는다.
function ProductModal({ product, onClose, returnFocusRef }) {
  const titleId = useId()
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const pressedBackdropRef = useRef(false)

  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`
  const hasSale = product.salePrice != null && product.salePrice < product.price
  const isSoldOut = product.stock === 0

  // 열릴 때: 뒤 화면 스크롤 막기 + X 버튼에 초점 / 닫힐 때: 되돌리고 card 로 초점
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const returnTarget = returnFocusRef.current
    const { overflow, paddingRight } = document.body.style

    // 스크롤바가 사라지면서 뒤 화면이 옆으로 밀리지 않게 그 폭만큼 채운다
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbarWidth}px`

    dialog.showModal()
    closeButtonRef.current.focus()

    return () => {
      dialog.close()
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      returnTarget?.focus()
    }
  }, [returnFocusRef])

  // Esc 키를 누르면 브라우저가 cancel 이벤트를 보낸다
  const handleCancel = (event) => {
    event.preventDefault()
    onClose()
  }

  // 내용은 안쪽 div 가 꽉 채우므로, dialog 자신이 눌렸다면 바깥 어두운 배경이다.
  // 안에서 글자를 끌다가 밖에서 손을 뗀 경우에는 닫지 않도록, 누르기 시작한 곳도 확인한다.
  const handleMouseDown = (event) => {
    pressedBackdropRef.current = event.target === event.currentTarget
  }
  const handleClick = (event) => {
    if (pressedBackdropRef.current && event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="product-modal"
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <button
        type="button"
        ref={closeButtonRef}
        className="product-modal__close"
        aria-label="상세 정보 닫기"
        onClick={onClose}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      <div className="product-modal__content">
        <div className="product-modal__image">
          <img src={imageSrc} alt={product.name} />
        </div>

        <div className="product-modal__info">
          {(product.isNew || product.isBest) && (
            <div className="product-modal__badges">
              {product.isNew && <span className="product-modal__badge product-modal__badge--new">NEW</span>}
              {product.isBest && <span className="product-modal__badge">BEST</span>}
            </div>
          )}
          <p className="product-modal__category">{product.category}</p>
          <h2 id={titleId} className="product-modal__name">
            {product.name}
          </h2>
          <p className="product-modal__price">
            {hasSale && <del className="product-modal__original-price">{formatPrice(product.price)}</del>}
            <strong>{formatPrice(hasSale ? product.salePrice : product.price)}</strong>
          </p>
          <p className="product-modal__desc">{product.description}</p>
          <p className="product-modal__stock">
            {isSoldOut ? <strong className="product-modal__sold-out">품절</strong> : `재고 ${product.stock}개`}
          </p>
        </div>
      </div>
    </dialog>
  )
}

export default ProductModal
