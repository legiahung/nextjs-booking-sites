import { BookingProvider, PickLink } from "@/components/BookingContext";
import BookingForm from "@/components/BookingForm";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import Sprite from "@/components/Sprite";
import TreatmentMenu from "@/components/TreatmentMenu";
import DataToggle from "@/components/DataToggle";
import { bookingOptions, money } from "@/lib/data";
import { DATASETS, KEYS, type Key } from "@/lib/worst";
import { loadConfig } from "@/lib/sheet";

// the param is read only outside production; production shows the owner's sheet (refreshed each minute) or lib/data.ts
export default async function Page(props: { searchParams: Promise<{ data?: string }> }) {
  const dev = process.env.NODE_ENV !== "production";
  const q = dev ? (await props.searchParams).data : undefined;
  const key: Key = (KEYS as readonly string[]).includes(q ?? "") ? (q as Key) : "demo";
  const cfg = key === "demo" ? await loadConfig() : DATASETS[key];
  const { site, treatments, categories, packages } = cfg;
  const options = bookingOptions(cfg);
  return (
    <BookingProvider initial={options[0] ?? ""} key={key}>
      {dev && <DataToggle active={key} />}
      <Sprite />
      <Header hasPackages={packages.length > 0} />

      <section className="band" id="treatments">
        <div className="wrap">
          <TreatmentMenu treatments={treatments} categories={categories} site={site}
            intro={<div><h2>Liệu trình</h2><p>Liệu trình nào cũng bắt đầu bằng ngâm chân nước muối ấm. Kỹ thuật viên hỏi bạn thích bấm mạnh hay nhẹ, mỏi chỗ nào thì làm kỹ chỗ đó.</p></div>}
          />
        </div>
      </section>

      {packages.length > 0 && (
        <section className="band pk" id="packages">
          <div className="wrap">
            <div className="head"><h2>Gói nửa ngày</h2><p className="muted">Gói nào cũng kết thúc bằng một ấm trà trong vườn. Hai gói dài có thêm bữa trưa trên sân thượng.</p></div>
            <div className="cards">
              {packages.map((p) => (
                <article className="card" key={p.id}>
                  <h3>{p.name}</h3>
                  <div className="price">{money(site, p.price)}</div>
                  <p className="muted">{p.meta}</p>
                  {p.items.length > 0 && <ul>{p.items.map((i) => <li key={i}><Icon name="check" />{i}</li>)}</ul>}
                  <PickLink treatment={p.pick} />
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band" id="book">
        <div className="wrap book">
          <div>
            <h2>Đặt lịch</h2>
            <p>Chọn ngày giờ bạn muốn đến. Trong giờ mở cửa, spa sẽ gọi lại xác nhận trong vòng một tiếng.</p>
            <p className="muted">Bạn đến sớm 10 phút để kịp uống trà và ngâm chân. Báo hủy trước 4 tiếng thì không mất phí.</p>
          </div>
          <BookingForm options={options} />
        </div>
      </section>

      <section className="band pk" id="visit">
        <div className="wrap visit">
          <div><h3><Icon name="map-pin" />Địa chỉ</h3><p>88 đường Bờ Biển, Nha Trang<br />(địa chỉ mẫu)</p></div>
          <div><h3><Icon name="clock" />Giờ mở cửa</h3><p>Mỗi ngày 9:00–21:00<br />Nhận khách muộn nhất 19:30</p></div>
          <div><h3><Icon name="phone" />Liên hệ</h3><p>Điện thoại, Zalo: 0258 555 0188 (số mẫu)<br />hello@saltlotus.example</p></div>
        </div>
      </section>

      <footer><span>© 2026 Salt &amp; Lotus Spa (tên tự đặt)</span><span>Mẫu portfolio · thiết kế và làm web: Hưng Lê</span></footer>
    </BookingProvider>
  );
}
