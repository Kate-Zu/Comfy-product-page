import "./CartPanel.css";
import { useCart } from "../../context/CartContext";

type CartPanelProps = {
  isOpen: boolean;
  onClose: () => void;
};

const CartPanel = ({ isOpen, onClose }: CartPanelProps) => {
  const { items } = useCart();

  if (!isOpen) return null;

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="cart-panel__backdrop" onClick={onClose}>
      <div
        className="cart-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-panel__header">
          <h3>Ваш кошик</h3>
          <button className="cart-panel__close" onClick={onClose}>
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-panel__empty">Кошик порожній</div>
        ) : (
          <>
            <div className="cart-panel__list">
              {items.map(({ product, quantity }) => (
                <div className="cart-panel__item" key={product.id}>
                  <div className="cart-panel__item-image">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="cart-panel__item-info">
                    <div className="cart-panel__item-title">
                      {product.title}
                    </div>
                    <div className="cart-panel__item-code">
                      Код: {product.code}
                    </div>
                    <div className="cart-panel__item-bottom">
                      <div className="cart-panel__item-qty">
                        Кількість: {quantity}
                      </div>
                      <div className="cart-panel__item-price">
                        {(product.price * quantity).toLocaleString("uk-UA")} ₴
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-panel__footer">
              <div className="cart-panel__total">
                Разом: {totalPrice.toLocaleString("uk-UA")} ₴
              </div>
              <button className="cart-panel__checkout">
                Перейти до оформлення
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPanel;
