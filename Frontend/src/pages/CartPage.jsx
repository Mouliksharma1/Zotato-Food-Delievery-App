import { useEffect, useState } from "react";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const saveCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item._id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    saveCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item._id === id
        ? {
            ...item,
            quantity: item.quantity > 1
              ? item.quantity - 1
              : 1,
          }
        : item
    );

    saveCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(
      (item) => item._id !== id
    );

    saveCart(updatedCart);
  };

  const clearCart = () => {
    localStorage.removeItem("cart");
    setCartItems([]);
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee = cartItems.length > 0 ? 40 : 0;

  const isDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const colors = {
    bg: isDark ? "#0f0f0f" : "#f8fafc",
    card: isDark ? "#181818" : "#ffffff",
    text: isDark ? "#ffffff" : "#111827",
    subText: isDark ? "#9ca3af" : "#6b7280",
    border: isDark ? "#2a2a2a" : "#e5e7eb",
    primary: "#df2d2d",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: colors.bg,
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            color: colors.text,
            fontSize: "40px",
            fontWeight: "900",
          }}
        >
          🛒 My Cart
        </h1>

        <p
          style={{
            color: colors.subText,
            marginTop: "5px",
            marginBottom: "25px",
          }}
        >
          {cartItems.length} item(s) added
        </p>

        {cartItems.length === 0 ? (
          <div
            style={{
              background: colors.card,
              border: `1px solid ${colors.border}`,
              borderRadius: "25px",
              padding: "60px 20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "70px" }}>🛒</div>

            <h2
              style={{
                color: colors.text,
                marginTop: "15px",
              }}
            >
              Cart Is Empty
            </h2>

            <p
              style={{
                color: colors.subText,
                marginTop: "10px",
              }}
            >
              Add some delicious food first 🍕
            </p>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item._id}
                style={{
                  background: colors.card,
                  border: `1px solid ${colors.border}`,
                  borderRadius: "24px",
                  padding: "18px",
                  marginBottom: "20px",
                  display: "flex",
                  gap: "20px",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <img
                  src={item.image}
                  alt={item.foodName}
                  style={{
                    width: "130px",
                    height: "130px",
                    objectFit: "cover",
                    borderRadius: "18px",
                  }}
                />

                <div
                  style={{
                    flex: 1,
                    minWidth: "200px",
                  }}
                >
                  <h2
                    style={{
                      color: colors.text,
                      fontSize: "24px",
                      fontWeight: "800",
                    }}
                  >
                    {item.foodName}
                  </h2>

                  <p
                    style={{
                      color: colors.primary,
                      fontSize: "24px",
                      fontWeight: "900",
                      marginTop: "10px",
                    }}
                  >
                    ₹{item.price}
                  </p>

                  <p
                    style={{
                      color: colors.subText,
                      marginTop: "5px",
                    }}
                  >
                    Subtotal: ₹
                    {item.price * item.quantity}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      background: colors.bg,
                      borderRadius: "999px",
                      padding: "10px 18px",
                      border: `1px solid ${colors.border}`,
                    }}
                  >
                    <button
                      onClick={() =>
                        decreaseQuantity(item._id)
                      }
                      style={{
                        border: "none",
                        background: "transparent",
                        color: colors.text,
                        fontSize: "24px",
                        cursor: "pointer",
                        fontWeight: "900",
                      }}
                    >
                      −
                    </button>

                    <span
                      style={{
                        color: colors.text,
                        fontWeight: "800",
                        minWidth: "20px",
                        textAlign: "center",
                      }}
                    >
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item._id)
                      }
                      style={{
                        border: "none",
                        background: "transparent",
                        color: colors.primary,
                        fontSize: "24px",
                        cursor: "pointer",
                        fontWeight: "900",
                      }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item._id)}
                    style={{
                      border: "none",
                      background: "#ef4444",
                      color: "white",
                      padding: "10px 14px",
                      borderRadius: "12px",
                      cursor: "pointer",
                      fontWeight: "700",
                    }}
                  >
                    🗑 Remove
                  </button>
                </div>
              </div>
            ))}

            <div
              style={{
                background: colors.card,
                border: `1px solid ${colors.border}`,
                borderRadius: "24px",
                padding: "25px",
                marginTop: "30px",
              }}
            >
              <h2
                style={{
                  color: colors.text,
                  marginBottom: "20px",
                }}
              >
                Bill Details
              </h2>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: colors.subText,
                  marginBottom: "12px",
                }}
              >
                <span>Items Total</span>
                <span>₹{total}</span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: colors.subText,
                  marginBottom: "12px",
                }}
              >
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>

              <hr
                style={{
                  borderColor: colors.border,
                  margin: "15px 0",
                }}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: colors.text,
                  fontSize: "28px",
                  fontWeight: "900",
                }}
              >
                <span>Total</span>

                <span
                  style={{
                    color: colors.primary,
                  }}
                >
                  ₹{total + deliveryFee}
                </span>
              </div>

              <button
                style={{
                  width: "100%",
                  marginTop: "25px",
                  padding: "16px",
                  borderRadius: "16px",
                  border: "none",
                  background: colors.primary,
                  color: "white",
                  fontWeight: "900",
                  fontSize: "18px",
                  cursor: "pointer",
                }}
              >
                Proceed To Checkout 🚀
              </button>

              <button
                onClick={clearCart}
                style={{
                  width: "100%",
                  marginTop: "12px",
                  padding: "14px",
                  borderRadius: "16px",
                  border: `1px solid ${colors.border}`,
                  background: "transparent",
                  color: colors.text,
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;