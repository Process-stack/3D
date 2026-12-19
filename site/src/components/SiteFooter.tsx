import { brand } from "@/data/copy";
import { editions } from "@/data/editions";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__brand">{brand.name}</p>
          <p className="footer__maker">{brand.maker}</p>
        </div>
        <p className="footer__list">{editions.map((e) => e.name).join(" · ")}</p>
      </div>
    </footer>
  );
}
