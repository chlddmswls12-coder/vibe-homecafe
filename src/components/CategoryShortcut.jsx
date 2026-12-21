import '../styles/CategoryShortcut.css'

// docs/brief.md 4번 카테고리 4개. 상품 목록 화면이 아직 없어서 일부러 눌러도 이동하지 않는 버튼이다.
// (머리말의 카테고리 메뉴와 같은 방식)
function CupIcon() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <path d="M10 18 H34 V28 a12 12 0 0 1 -24 0 Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M34 21 a5 5 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="8" y1="42" x2="36" y2="42" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function FabricIcon() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <rect x="9" y="11" width="30" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M14 20 q5 -4 10 0 t10 0 M14 28 q5 -4 10 0 t10 0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function TakeoutIcon() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <rect x="11" y="8" width="26" height="6" rx="2" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M13 14 L16 41 H32 L35 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="15" y1="25" x2="33" y2="25" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  )
}

function DecoIcon() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <rect x="16" y="22" width="16" height="19" rx="3" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <line x1="24" y1="22" x2="24" y2="17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 15 c-4 -4 -1 -7 0 -9 c1 2 4 5 0 9 Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  )
}

const categories = [
  { name: '그릇·식기류', Icon: CupIcon },
  { name: '패브릭', Icon: FabricIcon },
  { name: '주방 일회용품', Icon: TakeoutIcon },
  { name: '데코류', Icon: DecoIcon },
]

function CategoryShortcut() {
  return (
    <section className="section category-shortcut" aria-labelledby="category-shortcut-title">
      <h2 id="category-shortcut-title" className="section-title">
        카테고리
      </h2>
      <ul className="category-shortcut__list">
        {categories.map(({ name, Icon }) => (
          <li key={name}>
            <button type="button" className="category-shortcut__item">
              <span className="category-shortcut__icon">
                <Icon />
              </span>
              <span className="category-shortcut__name">{name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryShortcut
