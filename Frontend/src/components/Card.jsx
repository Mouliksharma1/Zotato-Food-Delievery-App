import { Link } from "react-router-dom";

const Card = ({ image, offer, foodName, restaurant, price, isVeg, id }) => {
  return (
    <Link to={`/food/${id}`}>
      <div className="w-full rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer">
        {/* Image Section */}
        <div className="relative h-48">
          <img
            src={image}
            alt={foodName}
            className="w-full h-full object-cover"
          />

          {/* Offer Badge */}
          <div
            style={{
              padding: "4px 12px",
            }}
            className="absolute bottom-3 left-3 bg-red-600 text-white rounded-lg text-sm font-semibold"
          >
            {offer}
          </div>
          <div
            className={`w-5 h-5 border-2 absolute flex justify-center items-center top-3 right-3 rounded-sm ${
              isVeg ? "border-green-600" : "border-red-600"
            }`}
          >
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                isVeg ? "bg-green-600" : "bg-red-600"
              }`}
            ></div>
          </div>
        </div>

        {/* Content Section */}
        <div
          style={{
            padding: "16px",
          }}
        >
          {/* Food Name + Veg/NonVeg */}
          <div className="flex justify-between items-center ">
            <h2 className="text-lg font-bold text-gray-800">{foodName}</h2>
            <div className="flex justify-center items-center flex-col gap-3">
              <span className="text-xl font-bold text-red-600">₹{price}/-</span>
            </div>
          </div>

          {/* Restaurant Name */}
          <p
            style={{
              marginTop: "4px",
            }}
            className="text-gray-500 text-sm"
          >
            {restaurant}
          </p>

          {/* Price */}
          <div
            style={{
              marginTop: "12px",
            }}
            className="flex justify-between items-center"
          ></div>
        </div>
      </div>
    </Link>
  );
};

export default Card;
