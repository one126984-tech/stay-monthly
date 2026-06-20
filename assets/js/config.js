/**
 * ZooS 공통 설정
 */

const FOOTER_CONFIG = {
  company: {
    name: '(주)주스 플랫폼',
    ceo: '홍길동',
    bizNumber: '000-00-00000',
    address: '서울특별시 강남구 테헤란로 123',
    mailOrder: '제 2026-서울강남-0000호',
    csPhone: '1544-0000',
    csHours: '평일 10:00 ~ 17:00 (점심 12:00 ~ 13:00)'
  },
  links: [
    { text: '회사소개', href: './company/about.html' },
    { text: '이용약관', href: './policy/terms.html' },
    { text: '개인정보처리방침', href: './policy/privacy.html', highlight: true },
    { text: '고객센터', href: './support/faq.html' }
  ],
  copyright: '© 2026 ZooS. All rights reserved.'
};

// 푸터 렌더링 함수
function renderFooter(containerSelector = '.footer') {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  
  const c = FOOTER_CONFIG.company;
  const linksHtml = FOOTER_CONFIG.links.map(l => 
    `\u003ca href="${l.href}"${l.highlight ? ' style="font-weight: 700;"' : ''}\u003e${l.text}\u003c/a\u003e`
  ).join('');
  
  container.innerHTML = `
    \u003cdiv class="footer-inner"\u003e
      \u003cdiv class="footer-top"\u003e
        \u003cdiv class="footer-logo"\u003e\u003cimg src="./assets/images/logo_zoos.png" alt="ZooS" style="height:32px;"\u003e\u003c/div\u003e
        \u003cdiv class="footer-links"\u003e${linksHtml}\u003c/div\u003e
      \u003c/div\u003e
      \u003cdiv class="footer-middle" style="margin-bottom: 24px; color: rgba(255,255,255,0.5); font-size: 0.813rem; line-height: 1.6;"\u003e
        \u003cp\u003e${c.name} | 대표자: ${c.ceo} | 사업자등록번호: ${c.bizNumber}\u003c/p\u003e
        \u003cp\u003e주소: ${c.address} | 통신판매업신고: ${c.mailOrder}\u003c/p\u003e
        \u003cp\u003e고객센터: ${c.csPhone} (${c.csHours})\u003c/p\u003e
      \u003c/div\u003e
      \u003cdiv class="footer-bottom"\u003e${FOOTER_CONFIG.copyright}\u003c/div\u003e
    \u003c/div\u003e
  `;
}

window.FOOTER_CONFIG = FOOTER_CONFIG;
window.renderFooter = renderFooter;
