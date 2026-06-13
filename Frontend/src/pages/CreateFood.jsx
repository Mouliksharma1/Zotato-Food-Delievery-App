import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../createfood.css";
import axios from "axios";

const CreateFood = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    videoName: "",
    description: "",
    video: null,
  });

  const [videoPreview, setVideoPreview] = useState(null);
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

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("video/")) {
        setError("Please select a valid video file");
        return;
      }
      if (file.size > 100 * 1024 * 1024) {
        setError("Video size must be less than 100MB");
        return;
      }
      setFormData((prev) => ({
        ...prev,
        video: file,
      }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.videoName.trim()) {
      setError("Please enter a video name");
      return;
    }

    if (!formData.description.trim()) {
      setError("Please enter a description");
      return;
    }

    if (!formData.video) {
      setError("Please select a video file");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();

      data.append("name", formData.videoName);
      data.append("description", formData.description);
      data.append("video", formData.video);
      data.append("foodPartnerId", id);

      const response = await axios.post(
        "http://localhost:3000/api/food",
        data,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      console.log("Food created successfully:", response.data);

      setSuccess("Food created successfully!");

      setFormData({
        videoName: "",
        description: "",
        video: null,
      });

      setVideoPreview(null);

      setTimeout(() => {
        navigate("/partner/dashboard");
      }, 2000);
    } catch (err) {
      console.error("Error creating food:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "An error occurred while creating food",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-food-container">
      <div className="create-food-wrapper">
        <h1 className="create-food-title">Add New Food Item</h1>
        <p className="create-food-subtitle">
          Create a new food item with video demonstration
        </p>

        <form onSubmit={handleSubmit} className="create-food-form">
          {/* Video Upload Section */}
          <div className="form-section">
            <label className="form-label">Upload Video</label>
            <div className="video-upload-area">
              {videoPreview ? (
                <div className="video-preview-container">
                  <video controls className="video-preview">
                    <source src={videoPreview} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <button
                    type="button"
                    className="remove-video-btn"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, video: null }));
                      setVideoPreview(null);
                    }}
                  >
                    ✕ Remove
                  </button>
                </div>
              ) : (
                <label className="upload-label">
                  <div className="upload-icon">📹</div>
                  <span className="upload-text">
                    Click to upload video or drag and drop
                  </span>
                  <span className="upload-hint">MP4, WebM (Max 100MB)</span>
                  <input
                    type="file"
                    name="video"
                    accept="video/*"
                    onChange={handleVideoChange}
                    className="file-input"
                  />
                </label>
              )}
            </div>
            {formData.video && (
              <div className="file-info">
                <p>📄 {formData.video.name}</p>
                <p>Size: {(formData.video.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            )}
          </div>

          {/* Video Name */}
          <div className="form-section">
            <label htmlFor="videoName" className="form-label">
              Food Item Name
            </label>
            <input
              type="text"
              id="videoName"
              name="videoName"
              value={formData.videoName}
              onChange={handleInputChange}
              placeholder="Enter food item name (e.g., Butter Chicken Biryani)"
              className="form-input"
              maxLength="100"
            />
            <span className="char-count">{formData.videoName.length}/100</span>
          </div>

          {/* Description */}
          <div className="form-section">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter detailed description of the food item (ingredients, preparation method, taste, etc.)"
              className="form-textarea"
              maxLength="500"
              rows="6"
            />
            <span className="char-count">
              {formData.description.length}/500
            </span>
          </div>

          {/* Error/Success Messages */}
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {/* Action Buttons */}
          <div className="form-actions">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? "Creating..." : "Create Food Item"}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/partner/dashboard/`)}
              className="btn btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFood;
