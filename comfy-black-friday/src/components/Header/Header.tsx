import "./Header.css";
import { FormEvent, useState } from "react";
import { useCart } from "../../context/CartContext";

type HeaderProps = {
  onSearch: (query: string) => void;
  onCartClick: () => void;
};

const Header = ({ onSearch, onCartClick }: HeaderProps) => {
  const [search, setSearch] = useState("");
  const { totalCount } = useCart();

  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("energy");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(search.trim());
  };

  const toggleCatalog = () => {
    setIsCatalogOpen((prev) => !prev);
  };

  return (
    <header className="header">
      <div className="header__top">
        Знижки на Чорну П'ятницю до -50% | Оплата Частинами від 15 платежів
      </div>

      <div className="header__main">
        <div className="header__part1">
          <div className="header__left">
            <button className="header__city">УКР</button>

            <button className="header__city">
              <img
                className="loc-img"
                src="https://img.icons8.com/?size=48&id=85049&format=png"
                alt="location-img"
              />
              <span className="text">Київ</span>
            </button>
          </div>

          <nav className="header__nav">
  <button>Акції</button>
  <button>Подарункові картки</button>
  <button>Магазини</button>
  <button>Доставка</button>
  <button>Повернення</button>
  <button>Trade-In</button>
  <button>COMFY допомагає</button>

  <div className="header__help">
    <button className="help-btn">
      <span className="help-btn__icon">&#128222;</span>
      Допомога
    </button>

    <div className="help-dropdown">
      <div className="help-dropdown__item">
        <span className="help-dropdown__icon help-dropdown__icon--orange">
          <img className="loc-img"
            src="https://cdn.comfy.ua/media/x/img3/icon-help.svg"
            alt="help-center"
          />
        </span>
        <div className="help-dropdown__text">
          <div className="help-dropdown__title">Центр допомоги</div>
        </div>
      </div>

      <div className="help-dropdown__item">
        <span className="help-dropdown__icon help-dropdown__icon--orange">
          <img className="loc-img"
            src="https://storage.googleapis.com/media.landbot.io/439559/channels/L14QGZJQTL7I9HEZAAM0QDFRDFFBCNSZ.png"
            alt="chat-menu"
           />
        </span>
        <div className="help-dropdown__text">
          <div className="help-dropdown__title">Чат на сайті</div>
        </div>
      </div>

      <div className="help-dropdown__item">
        <span className="help-dropdown__icon help-dropdown__icon--blue">
          <img className="loc-img"
            src="https://www.svgrepo.com/show/452200/fb-messenger.svg"
            alt="massenger-a"
          />
        </span>
        <div className="help-dropdown__text">
          <div className="help-dropdown__title">Messenger</div>
        </div>
      </div>

      <div className="help-dropdown__item">
        <span className="help-dropdown__icon help-dropdown__icon--violet">
          <img className="loc-img"
            src="https://img.icons8.com/ios_filled/512/FFFFFF/viber--v2.png"
            alt="viber-menu"
          />
        </span>
        <div className="help-dropdown__text">
          <div className="help-dropdown__title">Viber</div>
        </div>
      </div>

      <div className="help-dropdown__item">
        <span className="help-dropdown__icon help-dropdown__icon--cyan">
          <img className="loc-img"
            src="https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/telegram-white-icon.png"
            alt="telega-menu"
          />
        </span>
        <div className="help-dropdown__text">
          <div className="help-dropdown__title">Telegram</div>
        </div>
      </div>

      <div className="help-dropdown__item help-dropdown__item--phones">
        <span className="help-dropdown__icon help-dropdown__icon--orange">
          ☎
        </span>
        <div className="help-dropdown__text">
          <div className="help-dropdown__title">
            0-800-303-505 <br />
            0-800-600-506
          </div>
          <div className="help-dropdown__subtitle">
            з 8:00 до 21:00 (пн–нд)
            <br />
            Безкоштовно по Україні
          </div>
        </div>
      </div>

      <div className="help-dropdown__item help-dropdown__item--phones">
        <span className="help-dropdown__icon help-dropdown__icon--orange">
          ☎
        </span>
        <div className="help-dropdown__text">
          <div className="help-dropdown__title">044-39-39-505</div>
          <div className="help-dropdown__subtitle">
            Безкоштовно по Києву
            <br />
            зі стаціонарного
          </div>
        </div>
      </div>
    </div>
  </div>
</nav>
        </div>

        <div className="header__part2">
          <img
            className="header__logo"
            src="https://cdn.comfy.ua/media/blb/logo-bf-202522.svg"
            alt="comfy-black-fr"
          />

          <button
            type="button"
            className={`header__catalog ${isCatalogOpen ? "header__catalog--open" : ""
              }`}
            onClick={toggleCatalog}
          >
            <img
              className="icon-size"
              src="https://pic.onlinewebfonts.com/user/icons_6620.svg?width=5"
              alt="catalog"
            />
            Каталог
          </button>

          <form className="header__search" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="планшет"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="header__search-btn" type="submit">
              Знайти
              <img
                className="icon-size"
                src="https://uxwing.com/wp-content/themes/uxwing/download/user-interface/search-magnifying-glass-white-icon.png"
                alt="search_ico"
              />
            </button>
          </form>

          <div className="header__icons">
            <button className="header__icon-btn">
              <img
                className="icon-size"
                src="https://cdn-icons-png.flaticon.com/128/1077/1077063.png"
                alt="user-profile"
              />
              <div>Увійти</div>
            </button>

            <button className="header__icon-btn">
              <img
                className="icon-size"
                src="https://cdn-icons-png.flaticon.com/128/839/839947.png"
                alt="compare"
              />
              <div>Порівняння</div>
            </button>

            <button className="header__icon-btn">
              <img
                className="icon-size"
                src="https://cdn-icons-png.flaticon.com/128/1077/1077035.png"
                alt="saved"
              />
              <div>Обране</div>
            </button>

            <button className="header__icon-btn">
              <img
                className="icon-size"
                src="https://cdn-icons-png.flaticon.com/128/3031/3031145.png"
                alt="notification"
              />
              <div>Повідомлення</div>
            </button>
          </div>

          <button className="header__cart" onClick={onCartClick}>
            <img
              className="icon-size"
              src="https://icons.veryicon.com/png/o/miscellaneous/web-4/cart-64.png"
              alt="cart_ico"
            />
            <span>Кошик</span>
            {totalCount > 0 && (
              <span className="header__cart-badge">{totalCount}</span>
            )}
          </button>
        </div>
      </div>

      {isCatalogOpen && (
        <div className="catalog">
          <div className="catalog__inner">
            <div className="catalog__left">
              <button
                className={`catalog__item ${activeCategory === "energy" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("energy")}
              >
                <span className="catalog__item-icon">
                  <img src='https://cdn.comfy.ua/media/catalog/category/energy_2_2.svg' alt='energy' />
                </span>
                <span className="catalog__item-text">
                  Енергозабезпечення
                </span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "phones" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("phones")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/smartphone_11.svg" alt='tel' />
                </span>
                <span className="catalog__item-text">
                  Смартфони та телефони
                </span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "laptops" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("laptops")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/laptop_10.svg" alt='laptops' />
                </span>
                <span className="catalog__item-text">
                  Ноутбуки, планшети та ПК
                </span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "kitchen" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("kitchen")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/kitchen_6.svg" alt='kitchen' />
                </span>
                <span className="catalog__item-text">Техніка для кухні</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "home" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("home")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/tec-4-home_1.svg" alt='forhome' />
                </span>
                <span className="catalog__item-text">Техніка для дому</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "television" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("television")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/tv_8.svg" alt='television' />
                </span>
                <span className="catalog__item-text">Телевізори та мультимедіа</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "watch" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("watch")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/clock_6.svg" alt='watch' />
                </span>
                <span className="catalog__item-text">Смартгодинники та гаджети</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "audio" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("audio")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/audio_11.svg" alt='audio' />
                </span>
                <span className="catalog__item-text">Аудіо, фото та відео</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "game" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("game")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/gaming_7.svg" alt='game' />
                </span>
                <span className="catalog__item-text">Ігрові консолі та геймінг</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "beauty" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("beauty")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/beauty_6.svg" alt='beauty' />
                </span>
                <span className="catalog__item-text">Краса і здоров'я</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "boil" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("boil")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/cooking_6.svg" alt='boil' />
                </span>
                <span className="catalog__item-text">Посуд</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "chemistry" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("chemistry")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/clean_6.svg" alt='chemistry' />
                </span>
                <span className="catalog__item-text">Побутова хімія</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "deco" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("deco")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/bed_3_1.svg" alt='deco' />
                </span>
                <span className="catalog__item-text">Текстиль та декор</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "zoo" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("zoo")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/home-and-rest_1.svg" alt='zoo' />
                </span>
                <span className="catalog__item-text">Дім, відпочинок та зоотовари</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "children" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("children")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/kids-rainbow_1.svg" alt='children' />
                </span>
                <span className="catalog__item-text">Дитячі товари</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "car" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("car")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/tools_8.svg" alt='car' />
                </span>
                <span className="catalog__item-text">Інструменти і автотовари</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "outlet" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("outlet")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/outlet_8.svg" alt='outlet' />
                </span>
                <span className="catalog__item-text">OUTLET</span>
              </button>

              <button
                className={`catalog__item ${activeCategory === "soft" ? "catalog__item--active" : ""
                  }`}
                onMouseEnter={() => setActiveCategory("soft")}
              >
                <span className="catalog__item-icon">
                  <img src="https://cdn.comfy.ua/media/catalog/category/services_8.svg" alt='soft' />
                </span>
                <span className="catalog__item-text">Сервіси, підписки і софт</span>
              </button>

            </div>

            <div className="catalog__right">
              {activeCategory === "energy" && (
                <>
                  <div className="catalog__cols">
                    <div className="catalog__col">
                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Зарядні станції
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Bluetti</li>
                          <li className="catalog__list-el">Anker</li>
                          <li className="catalog__list-el">EcoFlow</li>
                          <li className="catalog__list-el">Jackery</li>
                          <li className="catalog__list">
                            Зарядні станції всі
                          </li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Сонячні інвертори
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Гібридні сонячні інвертори</li>
                          <li className="catalog__list-el">Автономні сонячні інвертори</li>
                          <li className="catalog__list-el">Сонячні інвертори всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Системи зберігання енергії
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">EcoFlow</li>
                          <li className="catalog__list-el">Solis</li>
                          <li className="catalog__list-el">Deye</li>
                          <li className="catalog__list-el">Системи зберігання енергії всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Сонячні панелі
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Портативні сонячні панелі</li>
                          <li className="catalog__list-el">Стаціонарні сонячні панелі</li>
                          <li className="catalog__list-el">Сонячні панелі всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__link-all">Всі категорії</h3>
                      </div>
                    </div>

                    <div className="catalog__col">
                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Генератори
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Бензинові</li>
                          <li className="catalog__list-el">Дизельні</li>
                          <li className="catalog__list-el">Газові</li>
                          <li className="catalog__list-el">Портативні генератори</li>
                          <li className="catalog__list-el">Генератори всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Джерела безперебійного живлення (ДБЖ)
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">ДБЖ для роутера</li>
                          <li className="catalog__list-el">ДБЖ з правильною синусоїдою</li>
                          <li className="catalog__list-el">ДБЖ лінійно-інтерактивні</li>
                          <li className="catalog__list-el">Дивитися всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Аксесуари для генераторів
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Кабелі та перехідники</li>
                          <li className="catalog__list-el">Чохли і захист</li>
                        </ul>
                      </div>
                    </div>

                    <div className="catalog__col">
                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Мобільні батареї
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">від 10000 до 19999 mAh</li>
                          <li className="catalog__list-el">від 20000 до 29999 mAh</li>
                          <li className="catalog__list-el">30000 mAh та більше</li>
                          <li className="catalog__list-el">Дивитися всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Аксесуари для зарядних станцій
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Сумки для зарядних станцій</li>
                          <li className="catalog__list-el">Кабелі для зарядних станцій</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Мережеві фільтри та подовжувачі
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Подовжувачі</li>
                          <li className="catalog__list-el">Мережеві фільтри</li>
                          <li className="catalog__list-el">Дивитися всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Розумні розетки
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Wi-Fi розетки</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">Ліхтарі</h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Портативні ліхтарі</li>
                          <li className="catalog__list-el">Налобні ліхтарі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Автомати захисту від перепадів напруги
                        </h3>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Автомобільні інвертори
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="catalog__banner">
                    <img
                      src="https://cdn.comfy.ua/media/x/brending-bannera/250_600_201.jpg"
                      alt="Comfy banner"
                    />
                  </div>
                </>
              )}

              {activeCategory === "phones" && (
                <>
                  <div className="catalog__cols">
                    <div className="catalog__col">
                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Смартфони
                        </h3>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Смартфони Apple
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Apple iPhone 17 Pro Max</li>
                          <li className="catalog__list-el">Apple iPhone 17 Pro</li>
                          <li className="catalog__list-el">Apple iPhone Air</li>
                          <li className="catalog__list-el">Apple iPhone 17</li>
                          <li className="catalog__list-el">Apple iPhone 16 Pro Max</li>
                          <li className="catalog__list-el">Apple iPhone 16</li>
                          <li className="catalog__list-el">Apple iPhone 15</li>
                          <li className="catalog__list-el">Apple iPhone 14</li>
                          <li className="catalog__list-el">Apple iPhone 13</li>
                          <li className="catalog__list-el">Apple iPhone Відновлені</li>
                          <li className="catalog__list-el">Переглянути всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__link-all">Всі категорії</h3>
                      </div>
                    </div>

                    <div className="catalog__col">
                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Смартфони Samsung
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Samsung Galaxy S25 Ultra</li>
                          <li className="catalog__list-el"> Samsung Galaxy S25 Edge</li>
                          <li className="catalog__list-el">Samsung Galaxy S25+</li>
                          <li className="catalog__list-el">Samsung Galaxy S25</li>
                          <li className="catalog__list-el">Samsung Galaxy S25FE</li>
                          <li className="catalog__list-el">Samsung Galaxy S24</li>
                          <li className="catalog__list-el">Samsung Galaxy S24FE</li>
                          <li className="catalog__list-el">Samsung Galaxy А56</li>
                          <li className="catalog__list-el">Samsung Galaxy A36</li>
                          <li className="catalog__list-el">Samsung Galaxy A26</li>
                          <li className="catalog__list-el">Переглянути всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">Смартфони Xiaomi</h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Xiaomi 15</li>
                          <li className="catalog__list-el">Xiaomi 15T Pro</li>
                          <li className="catalog__list-el">Xiaomi 15T</li>
                          <li className="catalog__list-el">Xiaomi Redmi Note 14 Pro+ 5G</li>
                          <li className="catalog__list-el">Xiaomi Redmi Note 14 Pro</li>
                          <li className="catalog__list-el">Xiaomi Redmi Note 14</li>
                          <li className="catalog__list-el">Xiaomi Redmi 15</li>
                          <li className="catalog__list-el">Xiaomi Redmi 15C</li>
                          <li className="catalog__list-el">Xiaomi Redmi A5</li>
                          <li className="catalog__list-el">Дивитися всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Смартфони Motorola
                        </h3>
                      </div>
                    </div>

                    <div className="catalog__col">
                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Смартфони Poco
                        </h3>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Смартфони Infinix
                        </h3>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Смартфони ОРРО
                        </h3>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">Відновлені смартфони</h3>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">Мобільні телефони</h3>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Аксесуари для смартфонів
                        </h3>
                        <ul className="catalog__list">
                          <li className="catalog__list-el">Чохли для смартфонів</li>
                          <li className="catalog__list-el">Захисні плівки та скло</li>
                          <li className="catalog__list-el">Навушники</li>
                          <li className="catalog__list-el">Зарядні пристрої для смартфонів</li>
                          <li className="catalog__list-el">Кабелі та перехідники</li>
                          <li className="catalog__list-el">Тримачі</li>
                          <li className="catalog__list-el">Мобільні батареї</li>
                          <li className="catalog__list-el">Дивитися всі</li>
                        </ul>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Телефони для дому та офісу
                        </h3>
                      </div>

                      <div className="catalog__block">
                        <h3 className="catalog__block-title">
                          Стартові пакети
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="catalog__banner">
                    <img
                      src="https://cdn.comfy.ua/media/x/brending-bannera/250_600_26_1.jpg"
                      alt="Comfy banner1"
                    />
                  </div>
                </>
              )}

              <div className="catalog__placeholder">
                {activeCategory == 'laptops' && (
                  <>
                    <div className="catalog__right">
                      <div className="catalog__cols">
                        <div className="catalog__col">
                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Ноутбуки
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Ноутбуки Apple</li>
                              <li className="catalog__list-el">Ноутбуки Acer</li>
                              <li className="catalog__list-el">Ноутбуки ASUS</li>
                              <li className="catalog__list-el">Ноутбуки Lenovo</li>
                              <li className="catalog__list-el">Ноутбуки HP</li>
                              <li className="catalog__list-el">Ноутбуки всі</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Системні блоки (ПК)
                            </h3>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Монітори
                            </h3>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Планшети
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Планшети Apple iPad</li>
                              <li className="catalog__list-el">Планшети Lenovo</li>
                              <li className="catalog__list-el">Планшети Samsung</li>
                              <li className="catalog__list-el">Планшети Xiaomi</li>
                              <li className="catalog__list-el">Планшети всі</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              БФП, принтери, сканери
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Принтери та БФП</li>
                              <li className="catalog__list-el">Сканери</li>
                              <li className="catalog__list-el">Ламінатори</li>
                              <li className="catalog__list-el">Картриджі, чорнила, тонери</li>
                              <li className="catalog__list-el">Офісний папір та фотопапір</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__link-all">Всі категорії</h3>
                          </div>
                        </div>

                        <div className="catalog__col">
                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Для геймерів
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Ігрові ноутбуки</li>
                              <li className="catalog__list-el">Ігрові системні блоки</li>
                              <li className="catalog__list-el">Монітори для ігор</li>
                              <li className="catalog__list-el">Геймерські гарнітури</li>
                              <li className="catalog__list-el">Ігрові миші</li>
                              <li className="catalog__list-el">Килимки для миші</li>
                              <li className="catalog__list-el">Ігрові клавіатури</li>
                              <li className="catalog__list-el">Крісла для геймерів та аксесуари</li>
                              <li className="catalog__list-el">Геймпади, джойстики, ігрові керма</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Накопичувачі інформації
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Флеш USB</li>
                              <li className="catalog__list-el">Жорсткі диски та аксесуари</li>
                              <li className="catalog__list-el">SSD диски</li>
                              <li className="catalog__list-el">Кардрідери та хаби</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Мережеве обладнання
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Маршрутизатори інтернет</li>
                              <li className="catalog__list-el">3G/4G модеми</li>
                              <li className="catalog__list-el">Адаптери Wi-Fi</li>
                              <li className="catalog__list-el">IP-камери</li>
                              <li className="catalog__list-el">Точки доступу</li>
                              <li className="catalog__list-el">Комутатор локальної мережі</li>
                              <li className="catalog__list-el">Дивитися всі</li>
                            </ul>
                          </div>
                        </div>

                        <div className="catalog__col">
                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Мережевий захист
                            </h3>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Комплектуючі для ПК
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Відеокарти</li>
                              <li className="catalog__list-el">Процесори</li>
                              <li className="catalog__list-el">Материнські плати</li>
                              <li className="catalog__list-el">Пам'ять DDR</li>
                              <li className="catalog__list-el">Дивитися всі</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Електронні книги
                            </h3>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Аксесуари для ноутбуків, планшетів та ПК
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Миші комп'ютерні</li>
                              <li className="catalog__list-el">Клавіатури</li>
                              <li className="catalog__list-el">Килимки для миші</li>
                              <li className="catalog__list-el">Чохли для планшетів</li>
                              <li className="catalog__list-el">Захисні плівки та скло для планшетів</li>
                              <li className="catalog__list-el">Сумки для ноутбуків</li>
                              <li className="catalog__list-el">Мікрофони</li>
                              <li className="catalog__list-el">Підставки під ноутбуки</li>
                              <li className="catalog__list-el">Підставки та тримачі для планшетів</li>
                              <li className="catalog__list-el">Кабелі та перехідники</li>
                              <li className="catalog__list-el">Переглянути всі</li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="catalog__banner">
                        <img
                          src="https://cdn.comfy.ua/media/x/brending-bannera/250_600_201.jpg"
                          alt="Comfy banner"
                        />
                      </div>
                    </div>
                  </>
                )}
                {activeCategory == 'kitchen' && (
                  <>
                    <div className="catalog__right">
                      <div className="catalog__cols">
                        <div className="catalog__col">
                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Велика техніка
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Холодильники</li>
                              <li className="catalog__list-el">Посудомийні машини</li>
                              <li className="catalog__list-el">Плити</li>
                              <li className="catalog__list-el">Морозильні камери</li>
                              <li className="catalog__list-el">Морозильні скрині</li>
                              <li className="catalog__list-el">Духові шафи</li>
                              <li className="catalog__list-el">Варильні поверхні</li>
                              <li className="catalog__list-el">Витяжки</li>
                              <li className="catalog__list-el">Мікрохвильові печі</li>
                              <li className="catalog__list-el">Дивитися всі</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Дрібна техніка
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Грилі-барбекю</li>
                              <li className="catalog__list-el">Блендери</li>
                              <li className="catalog__list-el">Мультиварки</li>
                              <li className="catalog__list-el">Мультипечі та аерогрилі</li>
                              <li className="catalog__list-el">Кухонні машини та комбайни</li>
                              <li className="catalog__list-el">М'ясорубки</li>
                              <li className="catalog__list-el">Чайники електричні</li>
                              <li className="catalog__list-el">Хлібопічки</li>
                              <li className="catalog__list-el">Міксери</li>
                              <li className="catalog__list-el">Дивитися всі</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__link-all">Всі категорії</h3>
                          </div>
                        </div>

                        <div className="catalog__col">
                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Вбудована техніка
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Духові шафи</li>
                              <li className="catalog__list-el">Варильні поверхні</li>
                              <li className="catalog__list-el">Комплекти вбудованої техніки</li>
                              <li className="catalog__list-el">Витяжки</li>
                              <li className="catalog__list-el">Посудомийні машини</li>
                              <li className="catalog__list-el">Холодильники</li>
                              <li className="catalog__list-el">Мікрохвильові печі</li>
                              <li className="catalog__list-el">Пральні машини</li>
                              <li className="catalog__list-el">Морозильні камери</li>
                              <li className="catalog__list-el">Дивитися всі</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Світ кави
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Кавомашини</li>
                              <li className="catalog__list-el">Кавоварки еспресо</li>
                              <li className="catalog__list-el">Кавоварки крапельні</li>
                              <li className="catalog__list-el">Кавоварки капсульні</li>
                              <li className="catalog__list-el">Кавоварки гейзерні</li>
                              <li className="catalog__list-el">Кавомолки</li>
                              <li className="catalog__list-el">Чистячі засоби для кавомашин</li>
                              <li className="catalog__list-el">Кава</li>
                              <li className="catalog__list-el">Дивитися всі</li>
                            </ul>
                          </div>
                        </div>
                        <div className="catalog__col">
                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Зберігання продуктів
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Хлібниці</li>
                              <li className="catalog__list-el">Сушарки для овочей і фруктів</li>
                              <li className="catalog__list-el">Аксесуари для сушарок овочів та фруктів</li>
                              <li className="catalog__list-el">Пакети для вакууматорів</li>
                              <li className="catalog__list-el">Термосумки</li>
                              <li className="catalog__list-el">Термоси</li>
                              <li className="catalog__list-el">Ємності для зберігання</li>
                            </ul>
                          </div>

                          <div className="catalog__block">
                            <h3 className="catalog__block-title">
                              Системи та фільтри для води
                            </h3>
                            <ul className="catalog__list">
                              <li className="catalog__list-el">Фільтри-глечики</li>
                              <li className="catalog__list-el">Картриджі для фільтрів-глечиків</li>
                              <li className="catalog__list-el">Системи зворотного осмосу</li>
                              <li className="catalog__list-el">Картриджі для систем зворотного осмосу</li>
                              <li className="catalog__list-el">Проточні фільтри</li>
                              <li className="catalog__list-el">Картриджі для проточних фільтрів</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="catalog__banner">
                        <img
                          src="https://cdn.comfy.ua/media/x/brending-bannera/250_600_201.jpg"
                          alt="Comfy banner"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )
      }
    </header>
  );
};

export default Header;