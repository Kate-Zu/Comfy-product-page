import React, { useState, useRef } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import CartPanel from "./components/CartPanel/CartPanel";
import { CartProvider } from "./context/CartContext";

type Category = {
  id: number;
  title: string;
  count: number;
  icon: string;
};

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // ref на блок с категориями
  const categoryStripRef = useRef<HTMLDivElement | null>(null);

  const categories: Category[] = [
    {
      id: 1,
      title: "Смартфони та\nтелефони",
      count: 1803,
      icon: "https://cdn.comfy.ua/media/catalog/category/smartphone_11.svg",
    },
    {
      id: 2,
      title: "Ноутбуки,\nпланшети т…",
      count: 9694,
      icon: "https://cdn.comfy.ua/media/catalog/category/laptop_10.svg",
    },
    {
      id: 3,
      title: "Техніка для кухні",
      count: 3857,
      icon: "https://cdn.comfy.ua/media/catalog/category/kitchen_6.svg",
    },
    {
      id: 4,
      title: "Техніка для дому",
      count: 1506,
      icon: "https://cdn.comfy.ua/media/catalog/category/tec-4-home_1.svg",
    },
    {
      id: 5,
      title: "Телевізори\nта мультимедіа",
      count: 630,
      icon: "https://cdn.comfy.ua/media/catalog/category/tv_8.svg",
    },
    {
      id: 6,
      title: "Смарт-годинники\nгаджети",
      count: 356,
      icon: "https://cdn.comfy.ua/media/catalog/category/clock_6.svg",
    },
  ];

  // функция прокрутки плашки
  const handleCategoryScroll = (direction: "left" | "right") => {
    const container = categoryStripRef.current;
    if (!container) return;

    const scrollStep = 260; // шаг прокрутки (подбери под ширину одной плашки)
    const delta = direction === "left" ? -scrollStep : scrollStep;

    container.scrollBy({
      left: delta,
      behavior: "smooth",
    });
  };

  return (
    <CartProvider>
      <div className="app">
        <Header
          onSearch={setSearchQuery}
          onCartClick={() => setIsCartOpen(true)}
        />

        <main>
          <div>
            <button className="header__home">
              <img
                className="ico__home"
                src="https://icon-library.com/images/white-home-icon-png/white-home-icon-png-7.jpg"
                alt="home"
              />
              &#8226;
              <span>Чорна п'ятниця</span>
            </button>
          </div>

          <section className="hero">
            <div className="hero__inner">
              <div className="hero__banner">
                <img
                  src="https://cdn.comfy.ua/media/x/brending-bannera/1366x200_1072.jpg"
                  alt="comfy-blackfriday-img"
                />
              </div>
            </div>
          </section>

          {/* Плашка категорий + кнопки прокрутки */}
          <div className="category-strip-wrapper">
            <button
              className="nav-btn nav-btn-left"
              onClick={() => handleCategoryScroll("left")}
            />

            <div className="category-strip" ref={categoryStripRef}>
              {categories.map((cat) => (
                <button key={cat.id} className="category-item">
                  <span className="category-badge">{cat.count}</span>

                  <div className="category-icon">
                    <img
                      className="category-icon-img"
                      src={cat.icon}
                      alt={cat.title}
                    />
                  </div>

                  <div className="category-text">
                    {cat.title.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        {i === 0 && cat.title.includes("\n") ? <br /> : null}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>

            <button
              className="nav-btn nav-btn-right"
              onClick={() => handleCategoryScroll("right")}
            />
          </div>

          <ProductGrid searchQuery={searchQuery} />

          <section className="reviews-section">
            <h2 className="reviews-section__title">Відгуки до товарів</h2>
            <div className="reviews-section__grid">
              <article className="review-card">
                <h3 className="review-card__title">
                  Відгук про Телевізор Samsung UE43U8000FUXUA
                </h3>
                <div className="review-card__date">27 листопада 2025</div>
                <p className="review-card__text">
                  Телевізор супер, функціонал теж на рівні...
                </p>
                <div className="review-card__more">Читати повністю</div>
              </article>

              <article className="review-card">
                <h3 className="review-card__title">
                  Відгук про Кавомашина Delonghi ECAM290.81 TB
                </h3>
                <div className="review-card__date">26 листопада 2025</div>
                <p className="review-card__text">
                  Купили й насолоджаємось смачнющим кофе! Рекомендую.
                </p>
                <div className="review-card__more">Читати повністю</div>
              </article>

              <article className="review-card">
                <h3 className="review-card__title">
                  Відгук про Телевізор JVC LT-43MU759
                </h3>
                <div className="review-card__date">26 листопада 2025</div>
                <p className="review-card__text">
                  Сьогодні купив його. Включив, трохи настроїв...
                </p>
                <div className="review-card__more">Читати повністю</div>
              </article>

              <article className="review-card">
                <h3 className="review-card__title">
                  Відгук про Набір посуду зі знімною ручкою Tefal
                </h3>
                <div className="review-card__date">26 листопада 2025</div>
                <p className="review-card__text">
                  Чудовий набір. Якість відмінна. Хотілось би ще...
                </p>
                <div className="review-card__more">Читати повністю</div>
              </article>

              <article className="review-card">
                <h3 className="review-card__title">
                  Відгук про Монітор ігровий MSI G255F
                </h3>
                <div className="review-card__date">26 листопада 2025</div>
                <p className="review-card__text">
                  Цей монітор мені справді сподобався, дуже вдале поєднання
                  ціни та якості...
                </p>
                <div className="review-card__more">Читати повністю</div>
              </article>
            </div>
          </section>

          <section className="bf-text-section">
            <h2>Чорна п'ятниця 2025 в COMFY: на що будуть знижки?</h2>
            <p>
              Чорна п'ятниця – це день, коли знижки здійснюють мрії й
              перетворюють шопінг на справжнє свято! Бажаєте оновити смартфон,
              придбати нову кавоварку або нарешті купити ігрову консоль чи
              пилосос? Усе це та багато іншого можна знайти за вигідними
              знижками в COMFY.
            </p>
            <p>
              Хоча Чорна п'ятниця цього року відзначається 28 листопада, ми
              розпочинаємо святковий розпродаж раніше. Тож Black Friday 2025
              триватиме з 24 листопада до 1 грудня включно. Обирайте необхідні
              девайси та товари для дому на сайті інтернет-магазину COMFY й
              купуйте їх за привабливими цінами!
            </p>
          </section>
        </main>

        <Footer />

        <CartPanel
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />
      </div>
    </CartProvider>
  );
};

export default App;
