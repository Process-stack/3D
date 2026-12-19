import { brand } from "@/data/copy";

export default function SiteHeader() {
  return (
    <header className="header">
      <a className="header__brand" href="#film" aria-label={`${brand.name}, back to the top`}>
        <span className="header__x" aria-hidden="true">X</span>
        <span className="header__word">Xtreme</span>
      </a>
      <nav className="header__nav" aria-label="Primary">
        <a href="#ingredients">Formula</a>
        <a href="#editions">Editions</a>
      </nav>
    </header>
  );
}
