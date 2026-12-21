import '../styles/UsageGuide.css'

// docs/brief.md 6번 메인 섹션의 '이용 안내'. 말투는 2번 컨셉(집에서 즐기는 홈카페)에 맞춘다.
const steps = [
  { title: '골라 담기', desc: '오늘의 홈카페에 어울리는 잔과 소품을 장바구니에 담아 보세요.' },
  { title: '결제하기', desc: '출근길에도 휴대폰으로 간단하게, 주문서만 확인하면 끝이에요.' },
  { title: '받아 보기', desc: '문 앞에 도착한 상자를 열면, 우리 집 카페가 문을 열어요.' },
]

function UsageGuide() {
  return (
    <section className="section usage-guide" aria-labelledby="usage-guide-title">
      <h2 id="usage-guide-title" className="section-title">
        이용 안내
      </h2>
      <ol className="usage-guide__steps">
        {steps.map((step, index) => (
          <li key={step.title} className="usage-guide__step">
            <span className="usage-guide__number">{index + 1}</span>
            <h3 className="usage-guide__step-title">{step.title}</h3>
            <p className="usage-guide__step-desc">{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default UsageGuide
