import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserRegister from "../Pages/UserRegister";
import UserLogin from "../Pages/UserLogin";
import PartnerRegister from "../Pages/PartnerRegister";
import PartnerLogin from "../Pages/PartnerLogin";
import HomePage from "../Pages/HomePage";
import PartnerDashBoard from "../pages/PartnerDashBoard";
import CreateFood from "../pages/CreateFood";
import Home from "../pages/Home";
import ContactPage from "../pages/ContactPage";
import ListFoodPage from "../pages/ListFoodPage";
import WhoPaysTheBill from "../pages/WhoPaysTheBill";
import FoodRoulette from "../pages/FoodRoulette";
import LoveCalculator from "../pages/LoveCalculator";
import LuckyDraw from "../pages/LuckyDraw";
import ReactionSpeedTest from "../pages/ReactionSpeedTest";
import SingleFoodPage from "../pages/SingleFoodPage";
import CartPage from "../pages/CartPage";
import OtpVerifyPage from "../pages/OtpVerifyPage";
import OtpVerifyPagePartner from "../pages/OtpVerifyPagePartner";
import TermsAndConditions from "../pages/TermsAndConditions";
import PartnershipAgreement from "../pages/PartnershipAgreement";
import GamesDashboard from "../pages/GamesDashboard";
import GoogleSuccess from "../pages/GoogleSuccess";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route
          path="/user/termsandconditions"
          element={<TermsAndConditions />}
        />
        <Route path="//user/forget-password" element={<OtpVerifyPage />} />
        <Route path="/user/home" element={<HomePage />} />
        <Route path="/user/contact" element={<ContactPage />} />
        <Route path="/user/cart" element={<CartPage />} />
        <Route path="/partner/register" element={<PartnerRegister />} />
        <Route path="/partner/login" element={<PartnerLogin />} />
        <Route path="/partner/agreement" element={<PartnershipAgreement />} />
        <Route
          path="/partner/forget-password"
          element={<OtpVerifyPagePartner />}
        />
        <Route path="/partner/dashboard" element={<PartnerDashBoard />} />
        <Route path="/partner/create-food" element={<CreateFood />} />
        <Route path="/partner/list-food" element={<ListFoodPage />} />
        <Route path="/games/" element={<GamesDashboard />} />
        <Route path="/games/whopaysthebill" element={<WhoPaysTheBill />} />
        <Route path="/games/foodroulette" element={<FoodRoulette />} />
        <Route path="/games/lovecalculator" element={<LoveCalculator />} />
        <Route path="/games/luckydraw" element={<LuckyDraw />} />
        <Route path="/games/reactionspeed" element={<ReactionSpeedTest />} />
        <Route path="/food/:id" element={<SingleFoodPage />} />
        <Route path="/google-success" element={<GoogleSuccess />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
