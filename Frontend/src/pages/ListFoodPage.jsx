import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../createfood.css";

const ListFood = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    foodName: "",
    price: "",
    restraunt: "",
    option: "veg",
    offer: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      image: file,
    }));

    setImagePreview(URL.createObjectURL(file));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.foodName ||
      !formData.price ||
      !formData.restraunt ||
      !formData.option ||
      !formData.image
    ) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = new FormData();

      data.append("foodName", formData.foodName);
      data.append("price", formData.price);
      data.append("restraunt", formData.restraunt);
      data.append("option", formData.option);
      data.append("offer", formData.offer);
      data.append("image", formData.image);

      const response = await axios.post(
        "http://localhost:3000/api/food/list-food",
        data,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);

      setSuccess("Food Added Successfully!");

      setTimeout(() => {
        navigate("/partner/dashboard");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-food-container">
      <div className="create-food-wrapper">
        <h1 className="create-food-title">
          Add Food Item
        </h1>

        <p className="create-food-subtitle">
          Add a delicious item to your restaurant menu
        </p>

        <form
          onSubmit={handleSubmit}
          className="create-food-form"
        >
          {/* IMAGE */}
          <div className="form-section">
            <label className="form-label">
              Food Image
            </label>

            <div className="video-upload-area">
              {imagePreview ? (
                <div className="video-preview-container">
                  <img
                    src={imagePreview}
                    alt="preview"
                    className="video-preview"
                  />

                  <button
                    type="button"
                    className="remove-video-btn"
                    onClick={() => {
                      setImagePreview(null);

                      setFormData((prev) => ({
                        ...prev,
                        image: null,
                      }));
                    }}
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="upload-label">
                  <div className="upload-icon">
                    🍔
                  </div>

                  <span className="upload-text">
                    Upload Food Image
                  </span>

                  <span className="upload-hint">
                    JPG, PNG, WEBP
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="file-input"
                  />
                </label>
              )}
            </div>
          </div>

          {/* FOOD NAME */}
          <div className="form-section">
            <label className="form-label">
              Food Name
            </label>

            <input
              type="text"
              name="foodName"
              value={formData.foodName}
              onChange={handleInputChange}
              placeholder="Butter Paneer Pizza"
              className="form-input"
            />
          </div>

          {/* PRICE */}
          <div className="form-section">
            <label className="form-label">
              Price
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="299"
              className="form-input"
            />
          </div>

          {/* RESTAURANT */}
          <div className="form-section">
            <label className="form-label">
              Restaurant Name
            </label>

            <input
              type="text"
              name="restraunt"
              value={formData.restraunt}
              onChange={handleInputChange}
              placeholder="Dominos"
              className="form-input"
            />
          </div>

          {/* OPTION */}
          <div className="form-section">
            <label className="form-label">
              Food Type
            </label>

            <select
              name="option"
              value={formData.option}
              onChange={handleInputChange}
              className="form-input"
            >
              <option value="veg">
                Veg
              </option>

              <option value="non-veg">
                Non Veg
              </option>
            </select>
          </div>

          {/* OFFER */}
          <div className="form-section">
            <label className="form-label">
              Offer
            </label>

            <input
              type="text"
              name="offer"
              value={formData.offer}
              onChange={handleInputChange}
              placeholder="20% OFF"
              className="form-input"
            />
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          <div className="form-actions">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading
                ? "Adding..."
                : "Add Food"}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                navigate("/partner/dashboard")
              }
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ListFood;