import "./FiltersSidebar.css";
import { useState } from "react";

const FiltersSidebar = () => {
  const [sectionsOpen, setSectionsOpen] = useState({
    category: true,
    brand: true,
    stock: true,
    promos: true,
  });

  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);

  const toggleSection = (key: keyof typeof sectionsOpen) => {
    setSectionsOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  const categories: { label: string; count: string }[] = [
    { label: "Смартфони та телефони", count: "147" },
    {
      label: "Ноутбуки, планшети та комп'ютерна техніка",
      count: "229",
    },
    { label: "Техніка для кухні", count: "410" },
    { label: "Техніка для дому", count: "232" },
    { label: "Телевізори та мультимедіа", count: "119" },
    { label: "Смарт-годинники та гаджети", count: "24" },
    { label: "Аудіо, фото та відео", count: "70" },
    { label: "Ігрові консолі та геймінг", count: "12" },
    { label: "Краса і здоров'я", count: "151" },
    { label: "Посуд", count: "103" },
    { label: "Побутова хімія", count: "55" },
    { label: "Дім, відпочинок та зоотовари", count: "49" },
    { label: "Дитячі товари", count: "81" },
    { label: "Інструменти і автотовари", count: "1" },
  ];

  const baseCategoriesCount = 5;
  const visibleCategories = showAllCategories
    ? categories
    : categories.slice(0, baseCategoriesCount);
  const extraCategoriesCount = categories.length - baseCategoriesCount;

  const brands: { label: string; count: string }[] = [
    { label: "Samsung", count: "125" },
    { label: "Lenovo", count: "29" },
    { label: "Xiaomi", count: "96" },
    { label: "Bosch", count: "45" },
    { label: "Philips", count: "110" },
    { label: "Tefal", count: "91" },
    { label: "Asus", count: "10" },
    { label: "LG", count: "13" },

    { label: "Daewoo", count: "4" },
    { label: "2E", count: "3" },
    { label: "2KHORECA", count: "1" },
    { label: "70mai", count: "1" },
    { label: "Вухастик", count: "1" },
    { label: "Добра господарочка", count: "2" },
    { label: "Євросвітло", count: "2" },
    { label: "Карапуз", count: "1" },
    { label: "Лемира", count: "1" },
    { label: "Ліпака", count: "1" },
    { label: "Мілам", count: "1" },
    { label: "Прованс", count: "4" },
    { label: "Пупсік", count: "1" },
    { label: "Руно", count: "2" },
    { label: "СВОД", count: "1" },
    { label: "A4tech", count: "2" },
    { label: "Acer", count: "7" },
    { label: "AENO", count: "5" },
    { label: "Airy", count: "1" },
    { label: "Alex Valex", count: "1" },
    { label: "Alles GUT!", count: "1" },
    { label: "Amazfit", count: "2" },
    { label: "Anker", count: "1" },
    { label: "ARCTIC", count: "2" },
    { label: "Ardesto", count: "29" },
    { label: "Ariel", count: "1" },
    { label: "Ariston", count: "4" },
    { label: "Armorstandart", count: "20" },
    { label: "Aspiring", count: "1" },
    { label: "Atlantic", count: "7" },
    { label: "Aula", count: "2" },
    { label: "Babyliss", count: "1" },
    { label: "BabyOno", count: "1" },
    { label: "Baseus", count: "2" },
    { label: "Beko", count: "17" },
    { label: "Billerbeck", count: "2" },
    { label: "Biltex", count: "6" },
    { label: "Blackview", count: "1" },
    { label: "Blaufisch", count: "1" },
    { label: "Blaupunkt", count: "2" },
    { label: "Bloody", count: "2" },
    { label: "Bohemia", count: "4" },
    { label: "Bonjour", count: "1" },
    { label: "Braun", count: "6" },
    { label: "Bravo chef", count: "1" },
    { label: "Brita", count: "1" },
    { label: "BRIX", count: "1" },
    { label: "Cablexpert", count: "4" },
    { label: "Camry", count: "1" },
    { label: "Canon", count: "7" },
    { label: "Canyon", count: "1" },
    { label: "Colorway", count: "29" },
    { label: "Comfy", count: "1" },
    { label: "Cooper&Hunter", count: "2" },
    { label: "Deerma", count: "7" },
    { label: "Delonghi", count: "18" },
    { label: "Digitop", count: "1" },
    { label: "Doogee", count: "1" },
    { label: "Dreame", count: "5" },
    { label: "Duracell", count: "1" },
    { label: "Dyson", count: "1" },
    { label: "Dyxon", count: "3" },
    { label: "Electrolux", count: "9" },
    { label: "ELEYUS", count: "6" },
    { label: "Enchen", count: "5" },
    { label: "Epson", count: "1" },
    { label: "Ergo", count: "2" },
    { label: "Esperanza", count: "6" },
    { label: "ETA", count: "2" },
    { label: "Eurogold", count: "4" },
    { label: "Eurohome", count: "3" },
    { label: "Expert PC", count: "10" },
    { label: "Fujifilm", count: "7" },
    { label: "GALAX", count: "3" },
    { label: "GamePro", count: "2" },
    { label: "Gelius", count: "5" },
    { label: "Gembird", count: "7" },
    { label: "Genius", count: "1" },
    { label: "Gigabyte", count: "1" },
    { label: "GM Textile", count: "7" },
    { label: "Gorenje", count: "48" },
    { label: "Grunhelm", count: "20" },
    { label: "Hansa", count: "4" },
    { label: "Hisense", count: "5" },
    { label: "Holmer", count: "2" },
    { label: "HP", count: "4" },
    { label: "Huawei", count: "3" },
    { label: "Indesit", count: "6" },
    { label: "INTERLUX", count: "13" },
    { label: "JBL", count: "20" },
    { label: "JVC", count: "1" },
    { label: "Karcher", count: "10" },
    { label: "Kenwood", count: "5" },
    { label: "Kingston", count: "9" },
    { label: "KIVI", count: "10" },
    { label: "Krauff", count: "29" },
    { label: "Krups", count: "6" },
    { label: "LEGO", count: "75" },
    { label: "Liberton", count: "19" },
    { label: "Logan", count: "12" },
    { label: "Logitech", count: "8" },
    { label: "Magio", count: "3" },
    { label: "MAKE", count: "15" },
    { label: "Marshall", count: "3" },
    { label: "Moulinex", count: "9" },
    { label: "MSI", count: "10" },
    { label: "Naipo", count: "2" },
    { label: "Nescafe", count: "1" },
    { label: "Nokia", count: "2" },
    { label: "Nomi", count: "6" },
    { label: "OPPO", count: "7" },
    { label: "Panasonic", count: "4" },
    { label: "Philips", count: "110" },
    { label: "PlayStation", count: "10" },
    { label: "Poco", count: "3" },
    { label: "Rowenta", count: "41" },
    { label: "Samsung", count: "125" },
    { label: "Scandix", count: "8" },
    { label: "Sigma mobile", count: "8" },
    { label: "Sony", count: "3" },
    { label: "TCL", count: "7" },
    { label: "TP-Link", count: "16" },
    { label: "Vestfrost", count: "22" },
    { label: "Whirlpool", count: "20" },
    { label: "Xiaomi", count: "96" },
    { label: "ZTE", count: "1" },
  ];

  const baseBrandsCount = 8;
  const visibleBrands = showAllBrands
    ? brands
    : brands.slice(0, baseBrandsCount);
  const extraBrandsCount = brands.length - baseBrandsCount;

  const promos = [
    { label: "КІБЕРПОНЕДІЛОК", count: "78" },
    { label: "КРАЩ", count: "618" },
    { label: "КРАЩ online", count: "1023" },
    { label: "5% бонусів за оплату онлайн", count: "265" },
    {
      label: "до -10% з карткою ПриватБанк Visa",
      count: "884",
    },
    {
      label: "ДОСТАВИМО за 1₴ в квартиру",
      count: "141",
    },
    {
      label: "ДОСТАВИМО за 1₴ у відділення",
      count: "660",
    },
    { label: "Оплата Частинами", count: "646" },
    { label: "Кредит 0,01%", count: "130" },
    { label: "Знижка", count: "1120" },
  ];

  return (
    <aside className="filters">
    
      <div className="filters__section filters__section--price">
        <div className="filters__section-title">Ціна</div>
        <div className="filters__price-row">
          <input className="filters__price-input" defaultValue={8} />
          <span className="filters__dash" />
          <input className="filters__price-input" defaultValue={699999} />
        </div>
        <button className="filters__apply-btn">ЗАСТОСУВАТИ</button>
      </div>

      <div className="filters__section">
        <div className="filters__section-header">
          <span className="filters__section-title">Розділ</span>
          <button
            className={`filters__toggle ${
              sectionsOpen.category ? "filters__toggle--open" : ""
            }`}
            onClick={() => toggleSection("category")}
          >
            <span className="filters__toggle-icon" />
          </button>
        </div>

        {sectionsOpen.category && (
          <>
            <div className="filters__search">
              <input
                className="filters__search-input"
                placeholder="Пошук"
              />
              <span className="filters__search-icon">
                <img className="filters__search-icon" src='https://www.svgrepo.com/show/356535/search-button.svg' alt='search'/>
              </span>
            </div>

            <div className="filters__list-wrapper">
              <ul className="filters__list">
                {visibleCategories.map(({ label, count }) => (
                  <li className="filters__list-item" key={label}>
                    <label className="filters__checkbox-row">
                      <input type="checkbox" className="filters__checkbox" />
                      <span className="filters__checkbox-box" />
                      <span className="filters__label-text">{label}</span>
                      <span className="filters__count">{count}</span>
                      <button className="filters__item-arrow">›</button>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {extraCategoriesCount > 0 && (
              <button
                className="filters__show-more"
                onClick={() => setShowAllCategories((prev) => !prev)}
              >
                {showAllCategories
                  ? "ПРИХОВАТИ"
                  : `ПОКАЗАТИ ЩЕ ${extraCategoriesCount}`}
              </button>
            )}
          </>
        )}
      </div>

      <div className="filters__section">
        <div className="filters__section-header">
          <span className="filters__section-title">Бренд</span>
          <button
            className={`filters__toggle ${
              sectionsOpen.brand ? "filters__toggle--open" : ""
            }`}
            onClick={() => toggleSection("brand")}
          >
            <span className="filters__toggle-icon" />
          </button>
        </div>

        {sectionsOpen.brand && (
          <>
            <div className="filters__search">
              <input
                className="filters__search-input"
                placeholder="Пошук"
              />
              <span className="filters__search-icon">
                <img className="filters__search-icon" src='https://www.svgrepo.com/show/356535/search-button.svg' alt='search'/>
              </span>
            </div>

            <div className="filters__list-wrapper">
              <ul className="filters__list">
                {visibleBrands.map(({ label, count }) => (
                  <li className="filters__list-item" key={label}>
                    <label className="filters__checkbox-row">
                      <input type="checkbox" className="filters__checkbox" />
                      <span className="filters__checkbox-box" />
                      <span className="filters__label-text">{label}</span>
                      <span className="filters__count">{count}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {extraBrandsCount > 0 && (
              <button
                className="filters__show-more"
                onClick={() => setShowAllBrands((prev) => !prev)}
              >
                {showAllBrands
                  ? "ПРИХОВАТИ"
                  : `ПОКАЗАТИ ЩЕ ${extraBrandsCount}`}
              </button>
            )}
          </>
        )}
      </div>

      <div className="filters__section">
        <div className="filters__section-header">
          <span className="filters__section-title">Наявність</span>
          <button
            className={`filters__toggle ${
              sectionsOpen.stock ? "filters__toggle--open" : ""
            }`}
            onClick={() => toggleSection("stock")}
          >
            <span className="filters__toggle-icon" />
          </button>
        </div>

        {sectionsOpen.stock && (
          <ul className="filters__list">
            <li className="filters__list-item">
              <label className="filters__checkbox-row">
                <input type="checkbox" className="filters__checkbox" />
                <span className="filters__checkbox-box" />
                <span className="filters__label-text">Тільки в наявності</span>
                <span className="filters__count">1419</span>
              </label>
            </li>
            <li className="filters__list-item">
              <label className="filters__checkbox-row">
                <input type="checkbox" className="filters__checkbox" />
                <span className="filters__checkbox-box" />
                <span className="filters__label-text">В магазині</span>
                <span className="filters__count">500</span>
              </label>
            </li>
          </ul>
        )}
      </div>

      <div className="filters__section">
        <div className="filters__section-header">
          <span className="filters__section-title">Діючі Акції</span>
          <button
            className={`filters__toggle ${
              sectionsOpen.promos ? "filters__toggle--open" : ""
            }`}
            onClick={() => toggleSection("promos")}
          >
            <span className="filters__toggle-icon" />
          </button>
        </div>

        {sectionsOpen.promos && (
          <>
            <ul className="filters__list">
              {promos.map(({ label, count }) => (
                <li className="filters__list-item" key={label}>
                  <label className="filters__checkbox-row">
                    <input type="checkbox" className="filters__checkbox" />
                    <span className="filters__checkbox-box" />
                    <span className="filters__label-text">{label}</span>
                    <span className="filters__count">{count}</span>
                  </label>
                </li>
              ))}
            </ul>

            <div className="filters__bottom-hint">
              Не вистачає фільтрів?
              <button className="filters__proposal-btn">Запропонуй!</button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};

export default FiltersSidebar;
