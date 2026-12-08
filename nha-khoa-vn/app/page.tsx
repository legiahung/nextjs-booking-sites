import { Sprite, Icon } from "@/components/Sprite";
import { Tooth } from "@/components/Tooth";
import { BookingCard } from "@/components/BookingCard";
import { DevToggle } from "@/components/DevToggle";
import { hoursLines } from "@/lib/booking";
import { DATASETS } from "@/lib/worst";
import { loadConfig } from "@/lib/sheet";

const STEPS = [
  ["Trò chuyện", "Bác sĩ dành mười phút nghe bạn kể chỗ nào khó chịu, rồi mới cầm tới dụng cụ."],
  ["Kiểm tra", "Khám và chụp X-quang nếu cần. Bạn xem phim trên màn hình cùng bác sĩ."],
  ["Lên kế hoạch", "Kế hoạch điều trị ghi rõ giá. Bạn mang về nhà, nghĩ kỹ rồi hãy quyết."],
];

export default async function Page({ searchParams }: { searchParams: Promise<{ data?: string }> }) {
  // dev only: reading searchParams would make the production page dynamic
  const dev = process.env.NODE_ENV !== "production";
  const key = dev ? (await searchParams).data ?? "demo" : "demo";
  const cfg = (dev && key !== "demo" && DATASETS[key]) || (await loadConfig()), { services, faq } = cfg, [h1, h2] = hoursLines(cfg);
  return (
    <>
      <Sprite />
      <div className="demo"><Icon name="info" /> Mẫu portfolio: Brightway là phòng khám tự đặt tên. Giá, giờ mở cửa và lịch hẹn chỉ để minh họa.</div>
      <nav>
        <a className="logo" href="#top"><svg width="24" height="26" viewBox="0 0 24 26" aria-hidden="true"><path d="M4 3c3-2 5 0 8 0s5-2 8 0c3 3 1 9 0 12-1 4-1 9-3 9s-2-6-5-6-3 6-5 6-2-5-3-9C3 12 1 6 4 3z" fill="#1640c8" /></svg>Brightway Dental</a>
        <div className="links"><a href="#services">Dịch vụ</a><a href="#first">Lần đầu đến</a><a href="#faq">Hỏi đáp</a><a href="#visit">Liên hệ</a></div>
        <a className="btn" href="#book">Đặt hẹn</a>
      </nav>

      <header className="hero band" id="top">
        <div className="wrap">
          <div>
            <h1>Đi khám răng mà không thấy sợ</h1>
            <p>Phòng khám gia đình, mở cả buổi tối và thứ Bảy. Báo giá rõ trước khi làm, không làm gì bạn chưa đồng ý.</p>
            <Tooth />
          </div>
          <BookingCard cfg={cfg} dataKey={dev ? key : undefined} />
        </div>
      </header>

      {services.length > 0 && <section className="band" id="services">
        <div className="wrap">
          <h2>Dịch vụ và bảng giá</h2>
          <div className="svc" id="svc">
            {services.map((s) => (
              <div key={s.name}><Icon name={s.icon} /><h3>{s.name}</h3><span className="p">{s.price}</span><p>{s.desc}</p></div>
            ))}
          </div>
        </div>
      </section>}

      <section className="band first" id="first">
        <div className="wrap">
          <h2>Lần đầu đến khám</h2>
          <div className="path">
            {STEPS.map(([t, p], i) => (
              <div key={t}><h3><i>{i + 1}</i>{t}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      {faq.length > 0 && <section className="band" id="faq">
        <div className="wrap faq">
          <h2>Câu hỏi hay gặp</h2>
          <div>
            {faq.map((f) => (
              <details key={f.q} open={!!f.open}><summary>{f.q}<Icon name="chevron-down" /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>}

      <section className="band visit" id="visit">
        <div className="wrap">
          <div><h3><Icon name="map-pin" />Địa chỉ</h3><p>45 đường Hồ Sen, Quận 3<br />(địa chỉ mẫu)</p></div>
          <div><h3><Icon name="clock" />Giờ mở cửa</h3><p>{h1}{h2 && <><br />{h2}</>}</p></div>
          <div><h3><Icon name="phone" />Điện thoại, Zalo</h3><p>028 555 0123 (số mẫu)<br />Ngày nào cũng có suất khám gấp</p></div>
        </div>
      </section>

      <footer><span>© 2026 Nha khoa Brightway (tên tự đặt)</span><span>Mẫu portfolio · thiết kế và làm web: Hưng Lê</span></footer>
      {dev && <DevToggle current={key} />}
    </>
  );
}
