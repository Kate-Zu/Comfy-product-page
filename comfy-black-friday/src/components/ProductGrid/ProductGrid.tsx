import "./ProductGrid.css";
import ProductCard from "../ProductCard/ProductCard";
import { products } from "../../data/product";
import FiltersSidebar from "../FiltersSidebar/FiltersSidebar";

type ProductGridProps = {
  searchQuery: string;
};

const ProductGrid = ({ searchQuery }: ProductGridProps) => {
  const normalized = searchQuery.toLowerCase();

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(normalized)
  );

  return (
    <section className="products">
      <div className="products__topbar">
        <div className="products__topbar-left">
          <h1 className="products__title">Чорна п'ятниця 2025</h1>

          <div className="products__meta">
            <span className="products__meta-count">10000 товарів</span>
            <span className="products__meta-page">сторінка 1</span>
          </div>
        </div>

        <div className="products__topbar-right">
          <div className="products__price-toggle">
            <button className="products__price-toggle-btn products__price-toggle-btn--active">
              Повна ціна
            </button>
            <button className="products__price-toggle-btn">
              Ціна в місяць
            </button>
          </div>

          <button className="products__sort-btn">
            За популярністю
            <svg
              className="products__sort-icon"
              width="14"
              height="14"
              viewBox="0 0 24 24"
            >
              <path d="M7 10l5 5 5-5H7z" fill="#777" />
            </svg>
          </button>

          <div className="products__view-switch">
            <button className="products__view-btn products__view-btn--active">
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"
                  fill="#00b341"
                />
              </svg>
            </button>
            <button className="products__view-btn">
              <svg width="16" height="16" viewBox="0 0 24 24">
                <path
                  d="M4 7h16v2H4zM4 11h16v2H4zM4 15h16v2H4z"
                  fill="#777"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="products__divider" />

      <div className="products__layout">

        <FiltersSidebar />

        <div className="products__content">
          <div className="products__grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
            {filtered.length === 0 && (
              <div className="products__empty">
                За запитом нічого не знайдено
              </div>
            )}
          </div>

          <div className="plashka__bottom">
            <div className="see__more">
              Показати більше
              <span>
                <button className="add-black__button">
                  +
                </button>
              </span>
            </div>

            <div className="divider"></div>

            <div className="products__pagination">
              <button className="products__page-btn products__page-btn--disabled">
                ← Назад
              </button>
              <button className="products__page-btn products__page-btn--disabled">
                1
              </button>
              <button className="products__page-btn">2</button>
              <button className="products__page-btn">3</button>
              <button className="products__page-btn">4</button>
              <button className="products__page-btn">5</button>
              <span className="products__page-btn">...</span>
              <button className="products__page-btn">200</button>
              <button className="products__page-btn1">Вперед →</button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
