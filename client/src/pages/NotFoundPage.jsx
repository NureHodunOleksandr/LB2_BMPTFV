import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="page">
      <div className="card empty-card not-found-card">
        <p className="eyebrow">404</p>
        <h2>Сторінку не знайдено</h2>
        <p>Адреса, яку ви відкрили, не існує в цьому SPA-застосунку.</p>
        <Link className="button button-primary" to="/">
          На головну
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
