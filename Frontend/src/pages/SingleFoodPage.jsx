import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const SingleDataPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [itemData, setItemData] = useState(null);
  const [loading, setLoading] = useState(true);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // check if item already exists
    const existingItem = cart.find((item) => item._id === itemData._id);

    if (existingItem) {
      // already in cart → just go to cart
      navigate("/user/cart");
      console.log("Item already in cart");
      return;
    }

    // not in cart → add it
    cart.push({
      _id: itemData._id,
      foodName: itemData.foodName,
      image: itemData.image,
      price: itemData.price,
      quantity: 1,
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/user/cart");

    console.log("Item Added");
  };

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/food/list-food/${id}`,
        );

        setItemData(response.data.itemData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchFood();
  }, [id]);

  const isDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const colors = {
    bg: isDark ? "#0f0f0f" : "#f7f7f7",
    card: isDark ? "#181818" : "#ffffff",
    text: isDark ? "#ffffff" : "#111111",
    subText: isDark ? "#9ca3af" : "#6b7280",
    border: isDark ? "#2a2a2a" : "#e5e7eb",
    primary: "#df2d2d",
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: colors.bg,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: colors.text,
          fontSize: "24px",
        }}
      >
        Loading...
      </div>
    );
  }

  if (!itemData) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: colors.bg,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: colors.text,
          fontSize: "24px",
        }}
      >
        Food Item Not Found
      </div>
    );
  }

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
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
          gap: "40px",
          alignItems: "center",
        }}
      >
        {/* Left Side Image */}

        <div>
          <img
            src={itemData.image}
            alt={itemData.foodName}
            style={{
              width: "100%",
              borderRadius: "24px",
              objectFit: "cover",
              boxShadow: "0 20px 50px rgba(0,0,0,.25)",
            }}
          />
        </div>

        {/* Right Side Content */}

        <div>
          <div
            style={{
              display: "inline-block",
              background: colors.primary,
              color: "white",
              padding: "8px 16px",
              borderRadius: "12px",
              fontWeight: "600",
              marginBottom: "20px",
            }}
          >
            {itemData.offer}
          </div>

          <h1
            style={{
              fontSize: "clamp(2.5rem,5vw,4rem)",
              fontWeight: "900",
              color: colors.text,
              marginBottom: "10px",
            }}
          >
            {itemData.foodName}
          </h1>

          <p
            style={{
              color: colors.subText,
              fontSize: "18px",
              marginBottom: "25px",
            }}
          >
            📍 {itemData.restraunt}
          </p>

          {/* Veg / Non Veg */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "25px",
            }}
          >
            <div
              style={{
                width: "22px",
                height: "22px",
                border: `2px solid ${
                  itemData.option === "veg" ? "#16a34a" : "#dc2626"
                }`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "4px",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: itemData.option === "veg" ? "#16a34a" : "#dc2626",
                }}
              />
            </div>

            <span
              style={{
                color: colors.text,
                fontWeight: "600",
              }}
            >
              {itemData.option === "veg" ? "Veg" : "Non Veg"}
            </span>
          </div>

          {/* Price */}

          <h2
            style={{
              fontSize: "48px",
              color: colors.primary,
              fontWeight: "900",
              marginBottom: "25px",
            }}
          >
            ₹{itemData.price}/-
          </h2>

          {/* Info Cards */}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                background: colors.card,
                border: `1px solid ${colors.border}`,
                padding: "15px",
                borderRadius: "14px",
                minWidth: "140px",
              }}
            >
              <p style={{ color: colors.subText }}>Restaurant</p>
              <h4 style={{ color: colors.text }}>{itemData.restraunt}</h4>
            </div>

            <div
              style={{
                background: colors.card,
                border: `1px solid ${colors.border}`,
                padding: "15px",
                borderRadius: "14px",
                minWidth: "140px",
              }}
            >
              <p style={{ color: colors.subText }}>Offer</p>
              <h4 style={{ color: colors.text }}>Available</h4>
            </div>
          </div>

          {/* Buttons */}

          <div
            style={{
              display: "flex",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={addToCart}
              style={{
                flex: 1,
                minWidth: "180px",
                padding: "16px",
                borderRadius: "16px",
                border: "none",
                background: colors.primary,
                color: "white",
                fontWeight: "800",
                fontSize: "17px",
                cursor: "pointer",
                boxShadow: "0 12px 30px rgba(223,45,45,.3)",
              }}
            >
              🛒 Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleDataPage;
