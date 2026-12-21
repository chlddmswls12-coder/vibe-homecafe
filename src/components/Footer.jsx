import '../styles/Footer.css'

// 모든 화면 맨 아래에 나오는 footer. 연락처·이메일은 가상 값이다.
const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* ① 상호와 저작권 */}
        <div className="footer__col">
          <p className="footer__brand">홈카페로그</p>
          <p className="footer__text">Homecafe Log</p>
          <p className="footer__copy">© {year} 홈카페로그. All rights reserved.</p>
        </div>

        {/* ② 고객센터 */}
        <div className="footer__col">
          <h2 className="footer__heading">고객센터</h2>
          <p className="footer__phone">010-0000-0000</p>
          <p className="footer__text">평일 10시~18시</p>
          <p className="footer__text">hello@example.com</p>
        </div>

        {/* ③ 이용 안내: 아직 화면이 없어서 글자만 */}
        <div className="footer__col">
          <h2 className="footer__heading">이용 안내</h2>
          <ul className="footer__list">
            <li className="footer__text">배송 안내</li>
            <li className="footer__text">교환·환불 안내</li>
          </ul>
        </div>
      </div>

      {/* 관리자 화면이 아직 없어서 눌러도 이동하지 않는다 */}
      <div className="footer__bottom">
        <button type="button" className="footer__admin">
          관리자
        </button>
      </div>
    </footer>
  )
}

export default Footer
