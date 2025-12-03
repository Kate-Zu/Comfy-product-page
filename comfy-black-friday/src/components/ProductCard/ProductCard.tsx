import "./ProductCard.css";
import { useState } from "react";
import type { Product } from "../../data/product";
import { useCart } from "../../context/CartContext";

type Props = {
  product: Product;
};

const ProductCard = ({ product }: Props) => {
  const { addToCart } = useCart();
  const [hovered, setHovered] = useState(false);

  const {
    title,
    code,
    price,
    oldPrice,
    bonus,
    rating,
    reviews,
    image,
    imageHover,
    imageBest,
    availabilityLabel,
    creditPerMonth,
    specs,
  } = product;

  const handleAdd = () => {
    addToCart(product);
  };

  return (
    <article
      className={`product-card ${hovered ? "product-card--hover" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {bonus && (
        <div className="product-card__bonus">
          <span>
            <img className='icon-top' src="https://cdn.comfy.ua/media/label/bf_vygoda_40_2.svg" alt="sale_propouse" />
          </span>
        </div>
      )}

      <div className="product-card__extra-label">
        <img className='icon-top' src="https://cdn.comfy.ua/media/label/vygoda-47_4.svg" alt="percent_sale" />
      </div>

      {code && <div className="product-card__code-top">Код: {code}</div>}

      <button className="product-card__circle-btn product-card__circle-btn--fav">
        <img className='icon-size' src="https://cdn-icons-png.flaticon.com/128/1077/1077035.png" alt="saved" />
      </button>
      <button className="product-card__circle-btn product-card__circle-btn--compare">
        <img className='icon-size' src="https://cdn-icons-png.flaticon.com/128/839/839947.png" alt="compare" />
      </button>

      <div className="product-card__image-wrap">
        <img
          src={hovered && imageHover ? imageHover : image}
          alt={title}
          className="product-card__image"
        />
      </div>

      <div className="product-card__colors">
        <span className="product-card__color product-card__color--active" />
        <span className="product-card__color1" />
        <span className="product-card__color2" />
        <span className="product-card__color3" />
        <span className="product-card__color" />
      </div>

      {availabilityLabel && (
        <div className="product-card__availability">
          <span className="product-card__availability-text">
            {availabilityLabel}
          </span>
          <span className="product-card__availability-line" />
        </div>
      )}

      <div className="product-card__title-row">
        {imageBest && (
          <img
            src={imageBest}
            alt="Кращ"
            className="product-card__label-img"
          />
        )}
        <a href="#" className="product-card__title">
          {title}
        </a>
      </div>

      <div className="product-card__rating">
        <span className="product-card__rating-star">★</span>
        <span>{rating}</span>
        <span className="product-card__rating-reviews">{reviews}</span>
      </div>

      <div className="product-card__delivery-pill">ДОСТАВИМО за 1₴</div>

      <div className="product-card__prices">
        {oldPrice && (
          <div className="product-card__old-wrapper">
            <span className="product-card__price-old">
              {oldPrice.toLocaleString("uk-UA")} ₴
            </span>
            {bonus && (
              <span className="product-card__discount">
                -{bonus.toLocaleString("uk-UA")} ₴
              </span>
            )}
          </div>
        )}
        <div className="product-card__price-current">
          {price.toLocaleString("uk-UA")} ₴
        </div>
      </div>

      {bonus && (
        <div className="product-card__bonus-bottom">
          +{Math.round(bonus / 8).toLocaleString("uk-UA")} ₴ на бонусний рахунок
        </div>
      )}

      <button className="product-card__cart-fab" onClick={handleAdd}>
        <img className='icon-size' src='https://uxwing.com/wp-content/themes/uxwing/download/e-commerce-currency-shopping/shopping-basket-white-icon.png' alt='cart'/>
      </button>

      <div
        className={`product-card__hover-extra ${
          hovered ? "product-card__hover-extra--visible" : ""
        }`}
      >
        {creditPerMonth && (
          <div className="product-card__installments">
            <span className="product-card__installments-icon">
              <img src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAdCAYAAACwuqxLAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAUkSURBVHgB7VVbbBRlFP7mn9nd7nZvbFtKay00QJWbBBBCgxINDyAKCA+oiZFUCWrERE14EBIfvDwYYkypiCYYTfCSkBAjCSaoAcUYAkFbLjYtaYVeaLftdrft3mdm5/ebTivY1hDjiw+cZDPz//P/5zvnO+c7C9yx25gqG5+SKytnXaht+qPjIUCZW7dwhiivNvv6+iS/K/iPplgHnpHwBaAM9wLSDTk6CEVzwaqeg+uxxNfHTzbta4sZ2WWzSwInWjuvH2+LpXhPTty33+uqqrw1M0TRl5e7hm/55hyQ7z8t4VGBXAZw8by7hO9DgDcIaF5AHwFGE9zLci8A6ZIy05/oHzCDP3iSekV5QKxTXRYy4WK451YXzp25+sgDDd+epm/TAWh4UsKlAZGZwFAP8X1AhoGUEMDivmUAwkMwF5BiEBrfdQOysxNS8cEy8xhd+wJQFsaP+17FlkdrZWtGrFv85lEbBBqCs4B0lHgWUMSIJZ0qdJ7hM8y1wewKzlEwSnTEmA0BBnMQq+dCzt6IyMYtvKNg25mLiG++V6nZ+dgxXojYtwQ8AiguIz2MzO0HZlQAPr77Q1yHeUI4NLmYQSzOszrQ1w8RKmJgSYg1a7Fydd1fnOvbX0Mub8Ym1gLZJOBxM4OcA6TngQDp0lhLg3uKBzJYIluuXPuoqSX64ui1xFVTqAXMLIFpFlDI5bF61UpYFhmQEun2FgynRfMEgEYI8kynCulIk/si1mCoi1mEx2ugS7HjkJjoGP4+Htm27EIwW1iu3lcDxONobGwcc2b29uLuK6dQ/7O552YXHd4hodqURBw6bD8mi2nxmROIQvmton7/KoxXYiLzwkvrDVEVFFm3QKpXhyc9gkCZV8aXzDtfur2hbqJdBVzk2sPo2Q0wyW8uTfkRyMtMrCwyXdHPJzm3zVIPnnTdaOppLmKxy+4qRqDSj+Ei7xE6X3OrFjR4WKws+1ylQ0mQMHWQGuQnp9Df/XrpPKY3q+ro2eX4u7CUSWsCWIw6VM6C0rmdjS0ujd2ksvCxKH7Ppq7hn03eZk0AmwqpOAKys7HF5mG/GxRYchj9vfroNI6Vo2uXLK4sUTbcGNYvPXG69Xs7I0x3UB57Q8LgGHB5MdZRem5c5DyfNaDsbJgy8Ap7txUUIYVCSmWI46N6jnX1ctfjC9756sRkIIE8qTFMx7lgW6pUrpuigg2qTfYtjE0LekXOEMqieYibIbRfGoLo6Bb3rJj3zXQUsYtsJXtvUpilY52dlB6A5DN24NkP4BRPjGxdul8pGDMR1BDvCyGy90PMP0J29n4Bee6icvbd+penApjKGBXUN3OXjhayzEgphpLqQcSQz8sDz1nm7g1J//zwK6qnSM0w08iGzTCLA46CbWa3v46QV3t4KkCKgy7Z74zkbNqhyc8ihzkEqxdBqfBrKC+FuvAun9CKBasGkc9BsiHCoTCam52p4C6vhFsk9ckAGgxGoHI/b88itmee2TAyJDqcATjCmVQ5n5Rxf4BB+L1wD8Sgt7YhlUhQccIht3EPrFm+K1MBJC+6S9k5/JNJcvBlBwD7fylShbHu8jCj7hYgaM8mHTLC7EZ0OfjLYcXHQelZcj/6D72NmoWqVbvrs7emALR0pT4tiEz3YHTwek/SjApFiB642xLtrZlwlT+4qCJc0d4ZjbeMjnR/crYnbtM6vHv9ropIycFC4ozQfjqFmgdLZXf3UD2cXpxWD//W7K5SNq2o9L23dWnt+Frgjv0v7U9UABF7kyu+DQAAAABJRU5ErkJggg==' alt='snale'/>
            </span>
            <span>
              Частинами від{" "}
              <strong>
                {creditPerMonth.toLocaleString("uk-UA")} ₴/міс.
              </strong>
            </span>
          </div>
        )}

        {specs && specs.length > 0 && (
          <ul className="product-card__specs">
            {specs.map((s) => (
              <li key={s}>{s}</li>))
            }
          </ul>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
