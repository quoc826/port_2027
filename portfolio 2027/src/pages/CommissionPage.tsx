import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, stagger } from 'animejs'

type Language = 'en' | 'vi'
type Term = { title: string; content: ReactNode }
type Package = { title: string; price: string; categoryTitle: string; categories: ReactNode[]; detailTitle: string; details: ReactNode[] }

const terms: Record<Language, Term[]> = {
  en: [
    { title: 'Payment & Revisions', content: <>Usually, <strong>a non-refundable 50% deposit</strong> is paid upfront, with the <strong>remaining 50% due before final delivery</strong>. Each order includes up to <strong>2 minor revisions at no extra cost</strong>. Up to <strong>2 additional revisions</strong> can be requested for <strong>$2</strong> per simple revision or <strong>$4 and up</strong> for complex revisions.</> },
    { title: 'Pricing & Ownership', content: <>Listed prices are base rates and may change depending on complexity, duration, stem export requirements, and the scope of usage rights. I reserve the right to decline any order.</> },
    { title: 'Commercial Use', content: <>Commercial use (paid games, commercial releases, or distribution on streaming platforms) must be agreed upon in advance. Credit must be given as <em>“Music/SFX by Lussixuss”</em>. A licensing fee or revenue share may apply.</> },
    { title: 'AI Policy', content: <>You may not use any of my audio files, stems, or arrangements to train AI, build datasets, or support AI related generative purposes.</> },
    { title: 'Workflow & Contact', content: <>Please provide references, a clear mood/BPM, or gameplay footage for SFX/Foley orders, and communicate respectfully throughout the project. Placing an order means you agree to these terms.</> },
  ],
  vi: [
    { title: 'Thanh toán & Chỉnh sửa', content: <>Thông thường bạn sẽ thanh toán trước <strong>50% tiền cọc (không hoàn lại)</strong> và <strong>50% còn lại trước khi nhận sản phẩm hoàn chỉnh</strong>. Đơn hàng bao gồm tối đa <strong>2 lần chỉnh sửa nhỏ miễn phí</strong>. Nếu phát sinh yêu cầu chỉnh sửa thêm (tối đa thêm <strong>2 lần sửa</strong>), mức phụ phí sẽ là <strong>$2</strong> cho chỉnh sửa đơn giản và <strong>từ $4 trở lên</strong> cho chỉnh sửa phức tạp.</> },
    { title: 'Giá cả & Quyền sở hữu', content: <>Mức giá niêm yết là giá cơ bản và có thể thay đổi tùy thuộc vào độ phức tạp, thời lượng, yêu cầu xuất file tách kênh (stems) và phạm vi quyền sử dụng. Tôi có quyền từ chối bất kỳ đơn đặt hàng nào.</> },
    { title: 'Sử dụng thương mại', content: <>Việc sử dụng cho mục đích thương mại (game có thu phí, phát hành thương mại, phân phối lên các nền tảng stream) cần được thỏa thuận trước, ghi rõ nguồn (<em>“Music/SFX by Lussixuss”</em>), và có thể đi kèm phụ phí bản quyền hoặc chia sẻ doanh thu.</> },
    { title: 'Chính sách về AI', content: <>Nghiêm cấm sử dụng bất kỳ tệp âm thanh, stems hoặc bản phối nào của tôi để huấn luyện AI, xây dựng tập dữ liệu (datasets) hoặc phục vụ các mục đích tạo sinh liên quan đến AI.</> },
    { title: 'Quy trình làm việc & Liên hệ', content: <>Vui lòng cung cấp tài liệu tham khảo (references), cảm xúc/BPM rõ ràng hoặc video gameplay (đối với đơn SFX/Foley) và giữ thái độ giao tiếp tôn trọng trong suốt quá trình làm việc. Việc đặt hàng đồng nghĩa với việc bạn đồng ý với các điều khoản này.</> },
  ],
}

const packages: Record<Language, Package[]> = {
  en: [
    { title: 'LEVEL 1', price: '$15 – $25', categoryTitle: 'Categories & Genres', categories: [<><strong>Music:</strong> Lofi, R&amp;B, Piano, Violin</>, <><strong>Custom Game SFX &amp; Foley:</strong> UI, footsteps, ambience</>], detailTitle: 'Details / Scope', details: [<><strong>Music:</strong> 30s – 1m30s</>, <><strong>SFX:</strong> Pack of 3–5 effects</>] },
    { title: 'LEVEL 2 — Full Tracks', price: '$50 – $80', categoryTitle: 'Categories & Genres', categories: [<><strong>Music:</strong> Electronic, Kawaii Future Bass, Lofi, R&amp;B</>], detailTitle: 'Details / Scope', details: [<>Duration: 2m – 4m</>, <>Includes complete Mix &amp; Master</>] },
    { title: 'LEVEL 3 — Custom Audio Projects', price: '~$150+', categoryTitle: 'Categories & Genres', categories: [<><strong>Advanced sound design:</strong> Attack, combat SFX, hit/impact, skill &amp; magic, weapon Foley, boss/creature roar, ...</>], detailTitle: 'Details / Scope', details: [<>Custom quote based on project scope (<em>project-based</em>)</>] },
  ],
  vi: [
    { title: 'LEVEL 1', price: '$15 – $25', categoryTitle: 'Hạng mục & Thể loại', categories: [<><strong>Nhạc:</strong> Lofi, R&amp;B, Piano, Violin</>, <><strong>Custom Game SFX &amp; Foley:</strong> UI, footstep, ambient</>], detailTitle: 'Chi tiết / Quy cách', details: [<><strong>Nhạc:</strong> 30s – 1m30s</>, <><strong>SFX:</strong> Gói 3–5 hiệu ứng</>] },
    { title: 'LEVEL 2 — Full Tracks', price: '$50 – $80', categoryTitle: 'Hạng mục & Thể loại', categories: [<><strong>Nhạc:</strong> Electronic, Kawaii Future Bass, Lofi, R&amp;B</>], detailTitle: 'Chi tiết / Quy cách', details: [<>Thời lượng: 2m – 4m</>, <>Đã bao gồm Mix &amp; Master hoàn chỉnh</>] },
    { title: 'LEVEL 3 — Custom Audio Projects', price: '~$150+', categoryTitle: 'Hạng mục & Thể loại', categories: [<><strong>Thiết kế hiệu ứng âm thanh chuyên sâu:</strong> Attack, combat SFX, hit/impact, skill &amp; magic, weapon foley, boss/creature roar, ...</>], detailTitle: 'Chi tiết / Quy cách', details: [<>Báo giá tùy chỉnh theo phạm vi dự án (<em>Project-based</em>)</>] },
  ],
}

export default function CommissionPage() {
  const pageRef = useRef<HTMLElement>(null)
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    const elements = pageRef.current?.querySelectorAll<HTMLElement>('.commission-heading, .commission-terms li, .commission-package')
    if (!elements?.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const entrance = animate(elements, { opacity: [0, 1], translateY: [16, 0], delay: stagger(70), duration: 520, ease: 'out(3)' })
    return () => { entrance.cancel() }
  }, [])

  return (
    <section className="commission-page" ref={pageRef}>
      <header className="commission-heading">
        <div className="commission-heading-top">
          <p className="commission-kicker">LUSSIXUSS · COMMISSION</p>
          <div className="commission-language" role="group" aria-label="Choose language">
            <button type="button" className={language === 'en' ? 'selected' : ''} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
            <button type="button" className={language === 'vi' ? 'selected' : ''} aria-pressed={language === 'vi'} onClick={() => setLanguage('vi')}>VI</button>
          </div>
        </div>
        <p>{language === 'en' ? 'Please review the information below before placing a commission order.' : 'Vui lòng đọc kỹ thông tin dưới đây trước khi gửi yêu cầu commission.'}</p>
      </header>
      <ol className="commission-terms">
        {terms[language].map((term, index) => <li key={term.title}><h2><span className="commission-number">{index + 1}.</span> {term.title}</h2><p>{term.content}</p></li>)}
      </ol>
      <section className="commission-pricing" aria-labelledby="commission-pricing-title">
        <h2 id="commission-pricing-title">{language === 'en' ? 'Commission Packages' : 'Gói Commission'}</h2>
        <div className="commission-package-grid">
          {packages[language].map((pack) => <article className="commission-package" key={pack.title}>
            <div className="commission-package-top"><h3>{pack.title}</h3><strong>{pack.price}</strong></div>
            <div className="commission-package-block"><h4>{pack.categoryTitle}</h4>{pack.categories.map((item, index) => <p key={index}>{item}</p>)}</div>
            <div className="commission-package-block"><h4>{pack.detailTitle}</h4>{pack.details.map((item, index) => <p key={index}>{item}</p>)}</div>
          </article>)}
        </div>
      </section>
    </section>
  )
}
