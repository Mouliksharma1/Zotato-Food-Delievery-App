const mongoose = require("mongoose");
const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken");
const config = require("../config/config");
const bcrypt = require("bcrypt");
const { sendEmail } = require("../services/email");
const foodPartnerModel = require("../model/foodpartner.model");
const contactModel = require("../model/contact.model");

const registerUser = async (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  isUserExists = await userModel.findOne({ email });
  if (isUserExists) {
    return res.status(400).json({ message: "User already exists" });
  }
  const user = await userModel.create({ fullName, email, password });
  const token = jwt.sign({ id: user._id }, config.JWT_SECRET, {
    expiresIn: "1h",
  });
  const subject = "Welcome to Zotato 🍕";
  const text = `
Welcome to Zotato!

Your account has been created successfully.

You can now explore restaurants, order food, and track deliveries.

Thank you for joining Zotato!

- Team Zotato
`;
  const html = `

<!DOCTYPE html>

<html>
<head>
<meta charset="UTF-8">
<title>Welcome to Zotato</title>
</head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">

      <tr>
        <td style="background:#e23744;padding:30px;text-align:center;">
          <h1 style="color:#ffffff;margin:0;">
            🍔 Zotato
          </h1>
        </td>
      </tr>

      <tr>
        <td style="padding:40px;">
          <h2 style="margin-top:0;color:#333;">
            Welcome to Zotato!
          </h2>

          <p style="font-size:16px;color:#555;line-height:1.6;">
            Thank you for joining Zotato. Your account has been successfully created.
          </p>

          <p style="font-size:16px;color:#555;line-height:1.6;">
            Discover amazing restaurants, order your favorite meals, and get them delivered right to your doorstep.
          </p>

          <div style="text-align:center;margin:35px 0;">
            <a href="http://localhost:5173"
               style="background:#e23744;color:#ffffff;text-decoration:none;padding:14px 30px;border-radius:8px;font-size:16px;font-weight:bold;">
               Start Exploring
            </a>
          </div>

          <p style="font-size:14px;color:#777;">
            If you did not create this account, please ignore this email.
          </p>
        </td>
      </tr>

      <tr>
        <td style="background:#fafafa;padding:20px;text-align:center;color:#999;font-size:13px;">
          © 2026 Zotato. All rights reserved.
        </td>
      </tr>

    </table>
  </td>
</tr>

  </table>
</body>
</html>
`;
  await sendEmail(email, subject, text, html);
  return res
    .status(201)
    .cookie("token", token, {
      httpOnly: true,
    })
    .json({
      message: "User registered successfully",
      user: {
        fullName: user.fullName,
        email: user.email,
      },
      token,
    });
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const isPasswordMatch = bcrypt.compareSync(password, user.password);
  if (!isPasswordMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const token = jwt.sign({ id: user._id }, config.JWT_SECRET, {
    expiresIn: "1h",
  });
  const subject = "Welcome Back to Zotato 🍕";
  const text = `
Welcome Back to Zotato!

You have successfully logged in.

You can now explore restaurants, order food, and track deliveries.

Thank you for choosing Zotato!

- Team Zotato
`;
  const html = `

<!DOCTYPE html>

<html>
<head>
<meta charset="UTF-8">
<title>Welcome Back to Zotato</title>
</head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">

      <tr>
        <td style="background:#e23744;padding:30px;text-align:center;">
          <h1 style="color:#ffffff;margin:0;">
            🍔 Zotato
          </h1>
        </td>
      </tr>

      <tr>
        <td style="padding:40px;">
          <h2 style="margin-top:0;color:#333;">
            Welcome Back to Zotato!
          </h2>

          <p style="font-size:16px;color:#555;line-height:1.6;">
            Thank you for choosing Zotato again. You have successfully logged in.
          </p>

          <p style="font-size:16px;color:#555;line-height:1.6;">
            Discover amazing restaurants, order your favorite meals, and get them delivered right to your doorstep.
          </p>

          <div style="text-align:center;margin:35px 0;">
            <a href="http://localhost:5173"
               style="background:#e23744;color:#ffffff;text-decoration:none;padding:14px 30px;border-radius:8px;font-size:16px;font-weight:bold;">
               Start Exploring
            </a>
          </div>

          <p style="font-size:14px;color:#777;">
            If you did not create this account, please ignore this email.
          </p>
        </td>
      </tr>

      <tr>
        <td style="background:#fafafa;padding:20px;text-align:center;color:#999;font-size:13px;">
          © 2026 Zotato. All rights reserved.
        </td>
      </tr>

    </table>
  </td>
</tr>

  </table>
</body>
</html>
`;
  await sendEmail(email, subject, text, html);
  return res
    .cookie("token", token, {
      httpOnly: true,
    })
    .status(200)
    .json({
      message: "User logged in successfully",
      user: {
        fullName: user.fullName,
        email: user.email,
      },
      token,
    });
};

const getUserData = async (req, res) => {
  const userId = req.userId;
  if (!userId) {
    return res.status(400).json({ message: "User Data Not Found" });
  }
  try {
    const userData = await userModel.findById(userId);
    res
      .status(200)
      .json({ message: "User Data Fetched Succesfully", userData });
  } catch (err) {
    res.status(400).json({ message: err });
  }
};

const logoutUser = async (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({ message: "User logged out successfully" });
};

const deleteUser = async (req, res) => {
  try {
    const removeUser = await userModel.findByIdAndDelete(req.userId);
    res.status(200).json({
      message: "User Deleted Succesfully",
    });
  } catch (err) {
    res.status(400).json({
      message: err,
    });
  }
};

const forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email not provided",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User does not exist with this email",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    user.resetOtp = otp;
    user.otpExpiry = Date.now() + 10 * 60 * 1000; // 10 min
    await user.save();

    await sendEmail(
      user.email,
      "Zotato - Password Reset OTP",
      `Your OTP is ${otp}. It will expire in 10 minutes.`,
      `
  <div style="
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #0f0f0f, #1a1a1a);
    padding: 40px 20px;
  ">
    
    <div style="
      max-width: 420px;
      margin: auto;
      background: #111;
      border-radius: 16px;
      padding: 30px;
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: 0 0 30px rgba(229, 9, 20, 0.15);
    ">

      <!-- Header -->
      <h2 style="
        color: #ffffff;
        text-align: center;
        margin-bottom: 10px;
        font-size: 22px;
        letter-spacing: 1px;
      ">
        Zotato Security Verification
      </h2>

      <p style="
        color: #aaaaaa;
        text-align: center;
        font-size: 13px;
        margin-bottom: 25px;
      ">
        Use the OTP below to reset your password securely
      </p>

      <!-- OTP BOX -->
      <div style="
        text-align: center;
        margin: 25px 0;
      ">
        <div style="
          display: inline-block;
          padding: 18px 30px;
          font-size: 28px;
          letter-spacing: 8px;
          font-weight: bold;
          color: #e50914;
          background: rgba(229, 9, 20, 0.08);
          border: 1px solid rgba(229, 9, 20, 0.4);
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(229, 9, 20, 0.25);
        ">
          ${otp}
        </div>
      </div>

      <!-- Footer -->
      <p style="
        color: #888;
        font-size: 12px;
        text-align: center;
        margin-top: 20px;
        line-height: 1.5;
      ">
        This OTP is valid for <b style="color:#fff;">10 minutes</b>.<br/>
        If you did not request this, ignore this email.
      </p>

      <div style="
        text-align: center;
        margin-top: 25px;
        font-size: 11px;
        color: #555;
      ">
        © Zotato • Secure Authentication System
      </div>

    </div>
  </div>
  `,
    );

    return res.status(200).json({
      message: "OTP sent successfully to email",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message || "Internal Server Error",
    });
  }
};


const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and OTP are required",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.resetOtp || !user.otpExpiry) {
      return res.status(400).json({
        message: "OTP not found. Please request again.",
      });
    }

    if (user.otpExpiry < Date.now()) {
      return res.status(400).json({
        message: "OTP expired",
      });
    }

    if (String(user.resetOtp) !== String(otp)) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    // Clear OTP
    user.resetOtp = null;
    user.otpExpiry = null;
    await user.save();

    // 🔥 LOGIN USER
    const token = jwt.sign(
      {
        id: user._id,
      },
      config.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    return res
      .cookie("token", token, {
        httpOnly: true,
      })
      .status(200)
      .json({
        message: "OTP verified and login successful",
        token,
        user: {
          fullName: user.fullName,
          email: user.email,
        },
      });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const registerFoodPartner = async (req, res) => {
  const { name, email, password, phone, address, contactName } = req.body;
  if (!name || !email || !password || !phone || !address || !contactName) {
    return res.status(400).json({ message: "All fields are required" });
  }
  isUserExists = await foodPartnerModel.findOne({ email });
  if (isUserExists) {
    return res.status(400).json({ message: "User already exists" });
  }
  const user = await foodPartnerModel.create({
    name,
    email,
    password,
    phone,
    address,
    contactName,
  });
  const token = jwt.sign({ id: user._id }, config.JWT_SECRET, {
    expiresIn: "1h",
  });
  const subject = "Welcome to Zotato Partner 🎉";

  const text = `
Welcome to Zotato Partner!

Your partner account has been created successfully.

You can now manage your restaurant, update menus, track orders, and grow your business with Zotato.

Thank you for partnering with us!

- Team Zotato
`;

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Welcome to Zotato Partner</title>
</head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="center" style="padding:40px 20px;">
<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">

<tr>
<td style="background:#e23744;padding:30px;text-align:center;">
<h1 style="color:#ffffff;margin:0;">🍽️ Zotato Partner</h1>
</td>
</tr>

<tr>
<td style="padding:40px;">
<h2 style="margin-top:0;color:#333;">Welcome Partner!</h2>

<p style="font-size:16px;color:#555;line-height:1.6;">
Your Zotato Partner account has been successfully created.
</p>

<p style="font-size:16px;color:#555;line-height:1.6;">
Start managing your restaurant, update menus, receive orders, and reach thousands of hungry customers.
</p>

<div style="text-align:center;margin:35px 0;">
<a href="http://localhost:5173/partner/login"
style="background:#e23744;color:#ffffff;text-decoration:none;padding:14px 30px;border-radius:8px;font-size:16px;font-weight:bold;">
Go To Dashboard
</a>
</div>

<p style="font-size:14px;color:#777;">
If you did not create this account, please contact support immediately.
</p>
</td>
</tr>

<tr>
<td style="background:#fafafa;padding:20px;text-align:center;color:#999;font-size:13px;">
© 2026 Zotato Partner. All rights reserved.
</td>
</tr>

</table>
</td>
</tr>
</table>
</body>
</html>
`;

  await sendEmail(email, subject, text, html);
  res
    .cookie("token", token, {
      httpOnly: true,
    })
    .status(201)
    .json({
      message: "Food partner registered successfully",
      user: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        contactName: user.contactName,
      },
      token,
    });
};

const loginFoodPartner = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const user = await foodPartnerModel.findOne({ email }).select("+password");
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const isPasswordMatch = bcrypt.compareSync(password, user.password);
  if (!isPasswordMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const token = jwt.sign({ id: user._id }, config.JWT_SECRET, {
    expiresIn: "1h",
  });
  const subject = "New Login to Your Zotato Partner Account 🔐";

  const text = `
Hello Partner,

A login was detected on your Zotato Partner account.

If this was you, no action is required.

If you do not recognize this activity, please change your password immediately.

Stay secure!

- Team Zotato
`;

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Partner Login Alert</title>
</head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="center" style="padding:40px 20px;">
<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">

<tr>
<td style="background:#e23744;padding:30px;text-align:center;">
<h1 style="color:#ffffff;margin:0;">🔐 Zotato Partner</h1>
</td>
</tr>

<tr>
<td style="padding:40px;">
<h2 style="margin-top:0;color:#333;">Login Detected</h2>

<p style="font-size:16px;color:#555;line-height:1.6;">
We noticed a successful login to your Zotato Partner account.
</p>

<p style="font-size:16px;color:#555;line-height:1.6;">
If this was you, you can safely ignore this email. If you do not recognize this login activity, we recommend changing your password immediately.
</p>

<div style="text-align:center;margin:35px 0;">
<a href="http://localhost:5173/partner/dashboard"
style="background:#e23744;color:#ffffff;text-decoration:none;padding:14px 30px;border-radius:8px;font-size:16px;font-weight:bold;">
Open Dashboard
</a>
</div>

<p style="font-size:14px;color:#777;">
For your security, never share your password with anyone.
</p>
</td>
</tr>

<tr>
<td style="background:#fafafa;padding:20px;text-align:center;color:#999;font-size:13px;">
© 2026 Zotato Partner. All rights reserved.
</td>
</tr>

</table>
</td>
</tr>
</table>
</body>
</html>
`;

  await sendEmail(email, subject, text, html);
  res
    .cookie("token", token, {
      httpOnly: true,
    })
    .status(200)
    .json({
      message: "Food partner logged in successfully",
      user: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        contactName: user.contactName,
      },
      token,
    });
};

const forgetPasswordPartner = async(req,res)=>{
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email not provided",
      });
    }

    const partner = await foodPartnerModel.findOne({ email });

    if (!partner) {
      return res.status(404).json({
        message: "partner does not exist with this email",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    partner.resetOtp = otp;
    partner.otpExpiry = Date.now() + 10 * 60 * 1000; // 10 min
    await partner.save();

    await sendEmail(
      partner.email,
      "Zotato - Password Reset OTP",
      `Your OTP is ${otp}. It will expire in 10 minutes.`,
      `
  <div style="
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #0f0f0f, #1a1a1a);
    padding: 40px 20px;
  ">
    
    <div style="
      max-width: 420px;
      margin: auto;
      background: #111;
      border-radius: 16px;
      padding: 30px;
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: 0 0 30px rgba(229, 9, 20, 0.15);
    ">

      <!-- Header -->
      <h2 style="
        color: #ffffff;
        text-align: center;
        margin-bottom: 10px;
        font-size: 22px;
        letter-spacing: 1px;
      ">
        Zotato Security Verification
      </h2>

      <p style="
        color: #aaaaaa;
        text-align: center;
        font-size: 13px;
        margin-bottom: 25px;
      ">
        Use the OTP below to reset your password securely
      </p>

      <!-- OTP BOX -->
      <div style="
        text-align: center;
        margin: 25px 0;
      ">
        <div style="
          display: inline-block;
          padding: 18px 30px;
          font-size: 28px;
          letter-spacing: 8px;
          font-weight: bold;
          color: #e50914;
          background: rgba(229, 9, 20, 0.08);
          border: 1px solid rgba(229, 9, 20, 0.4);
          border-radius: 12px;
          box-shadow: 0 0 20px rgba(229, 9, 20, 0.25);
        ">
          ${otp}
        </div>
      </div>

      <!-- Footer -->
      <p style="
        color: #888;
        font-size: 12px;
        text-align: center;
        margin-top: 20px;
        line-height: 1.5;
      ">
        This OTP is valid for <b style="color:#fff;">10 minutes</b>.<br/>
        If you did not request this, ignore this email.
      </p>

      <div style="
        text-align: center;
        margin-top: 25px;
        font-size: 11px;
        color: #555;
      ">
        © Zotato • Secure Authentication System
      </div>

    </div>
  </div>
  `,
    );

    return res.status(200).json({
      message: "OTP sent successfully to email",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message || "Internal Server Error",
    });
  }
}

const verifyOtpPartner = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and OTP are required",
      });
    }

    const partner = await foodPartnerModel.findOne({ email });

    if (!partner) {
      return res.status(404).json({
        message: "Partner not found",
      });
    }

    // OTP exists?
    if (!partner.resetOtp || !partner.otpExpiry) {
      return res.status(400).json({
        message: "OTP not found. Please request again.",
      });
    }

    // OTP expired?
    if (partner.otpExpiry < Date.now()) {
      return res.status(400).json({
        message: "OTP expired",
      });
    }

    // OTP match?
    if (String(partner.resetOtp) !== String(otp)) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    // Clear OTP
    partner.resetOtp = null;
    partner.otpExpiry = null;

    await partner.save();

    // Generate Login Token
    const token = jwt.sign(
      {
        id: partner._id,
      },
      config.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    return res
      .cookie("token", token, {
        httpOnly: true,
        secure: false, // true in production https
        sameSite: "lax",
      })
      .status(200)
      .json({
        message: "OTP verified and partner login successful",
        token,
        partner: {
          id: partner._id,
          name: partner.name,
          contactName: partner.contactName,
          email: partner.email,
          phone: partner.phone,
          address: partner.address,
        },
      });
  } catch (err) {
    console.log("VERIFY OTP PARTNER ERROR:", err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

const logoutFoodPartner = async (req, res) => {
  res.clearCookie("token");
  return res
    .status(200)
    .json({ message: "Food partner logged out successfully" });
};

const deletePartner = async (req, res) => {
  try {
    const removeUser = await foodPartnerModel.findByIdAndDelete(
      req.foodPartner.id,
    );
    console.log(req.foodPartner.id);
    res.status(200).json({
      message: "Partner Deleted Succesfully",
    });
  } catch (err) {
    res.status(400).json({
      message: err,
    });
  }
};

const createContact = async (req, res) => {
  const { name, email, phone, complain } = req.body;
  if (!name || !email || !phone || !complain) {
    return res.status(400).json({
      message: "All Feilds Are Required",
    });
  }
  try {
    const newContact = await contactModel.create({
      name,
      email,
      phone,
      complain,
    });
    res.status(201).json({
      message: "New Contact Created Successfully",
    });
  } catch (err) {
    res.status(400).json({
      message: err,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  deleteUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
  deletePartner,
  createContact,
  getUserData,
  forgetPassword,
  verifyOtp,
  forgetPasswordPartner,
  verifyOtpPartner
};
