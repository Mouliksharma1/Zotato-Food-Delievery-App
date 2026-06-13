import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../theme.css";
import "../partner-dashboard.css";
import axios from "axios";
import { BadgePlus, LogOut, Trash } from "lucide-react";

export default function PartnerDashboard() {
  const navigate = useNavigate();

  const [partner, setPartner] = useState({
    contactName: "John Smith",
    name: "The Italian Kitchen",
    phone: "+91789045XX34",
    businessEmail: "contact@italiankit.com",
  });

  useEffect(() => {
    const fetchPartnerDetails = async () => {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/foodpartner/dashboard",
          {},
          {
            withCredentials: true,
          },
        );
        setPartner(response.data.partnerDetails);
      } catch (error) {
        console.error("Error fetching partner details:", error);
      }
    };

    fetchPartnerDetails(); // Call the function
  }, []);

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to logout?")) {
      try {
        await axios.get("http://localhost:3000/auth/user/food-partner/logout", {
          withCredentials: true,
        });

        navigate("/partner/login");
      } catch (error) {
        console.error("Logout failed:", error);
      }
    }
  };

  const handleDelete = async () => {
    if (
      window.confirm("Are you sure you want to Permanently Delete Acoount?")
    ) {
      try {
        await axios.post(
          "http://localhost:3000/auth/user/food-partner/delete",
          {},
          {
            withCredentials: true,
          },
        );

        navigate("/partner/login");
      } catch (error) {
        console.error("Delete Account failed:", error);
      }
    }
  };

  const handleCreateFood = () => {
    console.log("Open create food modal");
    // Add navigation or modal open logic here
  };

  return (
    <div className="partner-dashboard">
      {/* Header */}
      <header className="dashboard-header-mobile flex items-center justify-center">
        <h1 className="header-title-mobile ">{partner.name} Dashboard</h1>
      </header>

      {/* Main Content */}
      <main className="dashboard-content-mobile">
        {/* Partner Info Card */}
        <div className="partner-info-mobile">
          <div className="info-card">
            <h2 className="info-title">Restaurant Information</h2>

            <div className="info-row">
              <span className="info-label">Owner Name</span>
              <span className="info-value">{partner.contactName}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Restaurant Name</span>
              <span className="info-value">{partner.name}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Phone</span>
              <span className="info-value">{partner.phone}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Business Email</span>
              <span className="info-value">{partner.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Address</span>
              <span className="info-value">{partner.address}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons-mobile">
          <Link to="/partner/create-food">
            <button
              className="btn btn-primary btn-full"
              onClick={handleCreateFood}
            >
              <BadgePlus /> Create Food Video
            </button>
          </Link>
          <Link to="/partner/list-food">
            <button
              className="btn btn-primary btn-full"
              onClick={handleCreateFood}
            >
              <BadgePlus /> List Food Items
            </button>
          </Link>

          <button className="btn btn-primary btn-full" onClick={handleLogout}>
            <LogOut /> Logout
          </button>

          <button className="btn btn-primary btn-full" onClick={handleDelete}>
            <Trash /> Delete Account
          </button>
        </div>
      </main>
    </div>
  );
}
