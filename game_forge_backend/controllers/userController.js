const { loginSchema, signupSchema, otpSchema, updprofile, changePassword, refreshTokenSchema, logoutSchema, userUpdSchema } = require("../validation/userValidation");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const sendOtpEmail = require("../utils/sendOtpEmail");
const Otp = require('../models/Otp');
const Role = require("../models/Role");
const { Op, fn, col, literal } = require("sequelize");
const Kyc = require("../models/Kyc");
const Review = require("../models/Review");
const Payment = require("../models/payment");
const WalletTransaction = require("../models/WalletTransaction");
const { createRefreshToken, verifyRefreshToken, revokeRefreshToken, revokeAllUserTokens } = require("../utils/refreshTokenUtils");
const Post = require("../models/Post");
const sendMail = require("../utils/mailService");

exports.signUp = async (req, res) => {
  const { error } = signupSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const { email,phone } = req.body;

  try {
  const existing = await User.findOne({
    where: {
      [Op.or]: [
        { email },
        { phone }
      ]
    }
  });

  if (existing) {
    return res.status(400).json({ message: "Email or phone number already registered" });
  }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await Otp.create({
      email,
      otp,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 mins
    });

    await sendOtpEmail(email, otp);

    return res.status(200).json({ message: "OTP sent to email" });

  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.verifyOtpAndRegister = async (req, res) => {
    const { error } = otpSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  
  const { first_name, last_name, email, password, otp,phone,address } = req.body;

  try {
    const record = await Otp.findOne({
      where: { email },
      order: [['createdAt', 'DESC']],
    });
  const existing = await User.findOne({
    where: {
      [Op.or]: [
        { email },
        { phone }
      ]
    }
  });

  if (existing) {
    return res.status(400).json({ message: "Email or phone number already registered" });
  }

    if (!record || record.otp !== otp || new Date() > record.expiresAt) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }
    //  const roleName = role.toLowerCase();
    // if (!["seller", "buyer"].includes(roleName)) {
    //   return res.status(400).json({ message: "User role must be 'seller' or 'buyer'" });
    // }
    const roleRecord = await Role.findOne({ where: { name: 'buyer' } });
    if (!roleRecord) {
      return res.status(400).json({ message: "Invalid role. Only 'seller' or 'buyer' allowed." });
    }

    // const status = roleRecord.name === 'seller' ? 'pending' : 'approved';

    const user = await User.create({
      first_name,
      last_name,
      email,
      password,
      phone,    
      address,     
      status:"approved",      
    });
    await user.addRole(roleRecord);

    await Otp.destroy({ where: { email } });
    await sendMail(
      email,
      "Welcome to Our GameForge",
      `<h2>Hello ${first_name},</h2>
       <p>Your account has been successfully created.</p>
       <p>You can now log in and start using our platform.</p>
       <br>
       <p>Best regards,<br>Team</p>`
    );

    const msg ="User registered successfully.";

    return res.status(201).json({ message: msg });

  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  const userId = req.user.id; // assuming middleware sets req.user
  const { error } = updprofile.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  const { first_name, last_name, phone,address,present_addrs,city,country,postal_code } = req.body;

  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.first_name = first_name || user.first_name;
    user.last_name = last_name || user.last_name;
    user.phone = phone || user.phone;
    user.address = address || user.address;
    user.present_addrs = present_addrs || user.present_addrs;
    user.country = country || user.country;
    user.postal_code = postal_code || user.postal_code;
    user.city = city || user.city;
  if (req.files && req.files.profile_image && req.files.profile_image[0]) {
      user.profile_image = `/uploads/users/${req.files.profile_image[0].filename}`;
    }
    await user.save();

    return res.status(200).json({ message: "Profile updated successfully", user });
  } catch (err) {
    // console.error("Update profile error:", err);
    res.status(500).json({ message: "Server error"});
  }
};

exports.updateBackProfile = async (req, res) => {
  
  const { error } = updprofile.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  const { first_name, last_name, phone,address,userId } = req.body;

  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.first_name = first_name || user.first_name;
    user.last_name = last_name || user.last_name;
    user.phone = phone || user.phone;
    user.address = address || user.address;
  if (req.files && req.files.profile_image && req.files.profile_image[0]) {
      user.profile_image = `/uploads/users/${req.files.profile_image[0].filename}`;
    }
    await user.save();

    return res.status(200).json({ message: "Profile updated successfully", user });
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.changePassword = async (req, res) => {
  const userId = req.user.id;
  const { error } = changePassword.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  const { currentPassword, newPassword } = req.body;

  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Current password is incorrect" });

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    await user.save();

    return res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Change password error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.userStatusUpd = async (req, res) => {
  const { error } = userUpdSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  const { status, userId } = req.body;
  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" }); 
    if(status !== user.status){   
    user.status = status;
    await user.save();
    }

    return res.status(200).json({ message: "User status updated successfully" });
  } catch (err) {
    console.error("Change password error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};



exports.login = async (req, res) => {
  const { error } = loginSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email }});

    if (!user || !user.password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (user.status == "blocked") {
       return res.status(403).json({ message: "Your account has been blocked." });
    }else if(user.status !== "approved") {
       return res.status(403).json({ message: "Account not approved yet" });

    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid email or password" });
    const roles = await user.getRoles();
    const roleNames = roles.map(role => role.name);
         //  Fetch latest KYC record if exists
    const kycRecord = await Kyc.findOne({
      where: { userId: user.id },
      order: [['createdAt', 'DESC']],
    });

    const token = jwt.sign(
      { id: user.id, email: user.email, roles:roleNames },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Create refresh token
    const refreshToken = await createRefreshToken(user.id);
    
    const kycStatus = kycRecord ? kycRecord.status : "not_requested";
    const rejectionReason = kycStatus === "rejected" ? kycRecord.rejection_reason : null;

    res.status(200).json({
      message: "Login successful",
      accessToken: token,
      refreshToken: refreshToken.token,
      user: {
        id: user.id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        address: user.address,
        roleNames,
        kycStatus,
        rejectionReason
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


exports.getUsersByRole = async (req, res) => {
  const { role } = req.query;
  const baseUrl = process.env.SERVER_URL || "http://localhost:5000";
  if (!role || !["seller", "buyer"].includes(role.toLowerCase())) {
    return res.status(400).json({ message: "Invalid or missing role. Use 'seller' or 'buyer'" });
  }

  try {
    const users = await User.findAll({
      include: [{
        model: Role,
        as: 'roles',
        where: { name: role.toLowerCase() },
        attributes: [],
        through: { attributes: [] }
      },{
        model: Kyc,
        as: "kyc", // person who did the transfer
        attributes: ["status", "rejectionReason"],
        required: false       
      },{
        model: Payment,
        as: "payments", // person who did the transfer        
        attributes: [],
        required: false 
      }],
      attributes: ['id', 'first_name', 'last_name', 'email', 'status', 'phone','profile_image','createdAt', [fn("SUM", col("payments.amount")), "totalPayments"],[fn("COUNT", col("payments.id")), "orders"]],
      group: ["User.id", "kyc.id"],
      raw:true
    });    
    const formattedUsers = users.map(user => ({      
      ...user,
      profile_image: user?.profile_image ? `${baseUrl}${user.profile_image}` : null,      
      kyc: {
        status: user["kyc.status"] || null,
        rejectionReason: user["kyc.rejectionReason"] || null
      }

    }));
    const cleanUsers = formattedUsers.map(({ ["kyc.status"]: _, ["kyc.rejectionReason"]: __, ...rest }) => rest);

    res.status(200).json({ users:cleanUsers });

  } catch (err) {
    console.error("Fetch users error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getUserById = async (req, res) => {
  const userId = req.user.id;

  try {
    const user = await User.findByPk(userId, {
      attributes: ['id', 'first_name', 'last_name', 'email', 'status', 'phone', 'address','profile_image','wallet'],
    });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    // Get KYC
    const kyc = await Kyc.findOne({ where: { userId } });
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    let formattedKyc = null;  
    
    if (kyc) {
      formattedKyc = {
        ...kyc.toJSON(),
        frontImage: kyc.frontImage ? `${url}${kyc.frontImage}` : null,
        backImage: kyc.backImage ? `${url}${kyc.backImage}` : null, 
        profileImage: kyc.profileImage ? `${url}${kyc.profileImage}` : null 
    }
  }
    
    const reviews = await Review.findAll({ where: { reviewed_id: userId } });
    
    // Get Payments with statistics
    let payments = await Payment.findAll({ where: { user_id: userId } });
    
    // Get Wallet Transactions
    const walletTransactions = await WalletTransaction.findAll({
      where: { user_id: userId },
      order: [['createdAt', 'DESC']],
      limit: 20 // Get last 20 transactions
    });
    
    // Calculate payment statistics
    const paymentStats = {
      total: payments.length,
      pending: payments.filter(payment => payment.status === 'pending').length,
      approved: payments.filter(payment => payment.status === 'approved').length,
      declined: payments.filter(payment => payment.status === 'declined').length,
      dispute: payments.filter(payment => payment.status === 'dispute').length
    };
    
    // Calculate total amounts
    const totalAmount = payments.reduce((sum, payment) => sum + (payment.amount || 0), 0);
    const approvedAmount = payments
      .filter(payment => payment.status === 'approved')
      .reduce((sum, payment) => sum + (payment.amount || 0), 0);
    const pendingAmount = payments
      .filter(payment => payment.status === 'pending')
      .reduce((sum, payment) => sum + (payment.amount || 0), 0);
    const disputeAmount = payments
      .filter(payment => payment.status === 'dispute')
      .reduce((sum, payment) => sum + (payment.amount || 0), 0);
    
    // Add amount statistics
    const amountStats = {
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      approvedAmount: parseFloat(approvedAmount.toFixed(2)),
      pendingAmount: parseFloat(pendingAmount.toFixed(2)),
      disputeAmount: parseFloat(disputeAmount.toFixed(2))
    };
    
    // Calculate wallet transaction statistics
    const walletStats = {
      totalTransactions: walletTransactions.length,
      totalReceived: walletTransactions
        .filter(tx => tx.type === 'payment_received')
        .reduce((sum, tx) => sum + (tx.amount || 0), 0),
      totalWithdrawn: walletTransactions
        .filter(tx => tx.type === 'withdrawal')
        .reduce((sum, tx) => sum + (tx.amount || 0), 0),
      totalRefunds: walletTransactions
        .filter(tx => tx.type === 'refund')
        .reduce((sum, tx) => sum + (tx.amount || 0), 0)
    };
    
    // Format payments with URL
    // payments = payments.map(payment => {
    //   const json = payment.toJSON();
    //   json.image = json.image ? `${url}${json.image}` : null;
    //   return json;
    // });
    
    // Add env URL to profile_image
    const userJson = user.toJSON();
    userJson.profile_image = userJson.profile_image ? `${url}${userJson.profile_image}` : null;
    let overallRating = 0;
    if (reviews.length > 0) {
      const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
      overallRating = parseFloat((totalRating / reviews.length).toFixed(1));      
    }
    res.status(200).json({ 
      user: userJson, 
      kyc: formattedKyc, 
      reviews,
      overallRating,       
      paymentStats,
      amountStats,
      walletStats,
      walletTransactions,    
    });    


  } catch (err) {
    console.error("Get user error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getUserByIdWithRew = async (req, res) => {
  const userId = req.params.userId;

  try {
    const user = await User.findByPk(userId, {
      attributes: ['id', 'first_name', 'last_name', 'email', 'status', 'phone', 'address','profile_image','wallet'],
     include: {
         model: Review,
          as:"reviewed",
          attributes: ['id', 'rating','comment','reviewer_id','reviewer_id'],          
          include: [
            {
              model: User,     
              as: 'reviewer',          
              attributes: ['first_name', 'last_name', 'profile_image'],
            }
          ],        
      }});
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    
  
    // Add env URL to profile_image
    const userJson = user.toJSON();
    userJson.profile_image = userJson.profile_image ? `${url}${userJson.profile_image}` : null;
    userJson.reviewed = userJson.reviewed.map(r => {
      if (r.reviewer && r.reviewer.profile_image) {
        r.reviewer.profile_image = `${url}${r.reviewer.profile_image}`; 
      }
      return r;
    });
    let overallRating = 0;
    if (userJson.reviewed.length > 0) {
      const totalRating = userJson.reviewed.reduce((sum, r) => sum + r.rating, 0);
      overallRating = parseFloat((totalRating / userJson.reviewed.length).toFixed(1));
    }
    
    res.status(200).json({ 
      user: userJson,      
      overallRating
    });    


  } catch (err) {
    console.error("Get user error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getUserByIdBack = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await User.findByPk(userId, {
      attributes: ['id', 'first_name', 'last_name', 'email', 'status', 'phone', 'profile_image', 'wallet','present_addrs','country','city','postal_code'],
    });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    // Get KYC
    const kyc = await Kyc.findOne({ where: { userId } });
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    let formattedKyc = null;  
    
    if (kyc) {
      formattedKyc = {
        ...kyc.toJSON(),
        frontImage: kyc.frontImage ? `${url}${kyc.frontImage}` : null,
        backImage: kyc.backImage ? `${url}${kyc.backImage}` : null,        
        profileImage: kyc.profileImage ? `${url}${kyc.profileImage}` : null,        
      };
    }
    
    const reviews = await Review.findAll({ where: { reviewed_id: userId } });
    
    // Get Payments with statistics
    let payments = await Payment.findAll({ where: { user_id: userId } });
    
    // Calculate payment statistics
    const paymentStats = {
      total: payments.length,
      pending: payments.filter(payment => payment.status === 'pending').length,
      approved: payments.filter(payment => payment.status === 'approved').length,
      declined: payments.filter(payment => payment.status === 'declined').length,
      dispute: payments.filter(payment => payment.status === 'dispute').length
    };
    
    // Calculate total amounts
    const totalAmount = payments.reduce((sum, payment) => sum + (payment.amount || 0), 0);
    const approvedAmount = payments
      .filter(payment => payment.status === 'approved')
      .reduce((sum, payment) => sum + (payment.amount || 0), 0);
    const pendingAmount = payments
      .filter(payment => payment.status === 'pending')
      .reduce((sum, payment) => sum + (payment.amount || 0), 0);
    const disputeAmount = payments
      .filter(payment => payment.status === 'dispute')
      .reduce((sum, payment) => sum + (payment.amount || 0), 0);
    
    // Add amount statistics
    const amountStats = {
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      approvedAmount: parseFloat(approvedAmount.toFixed(2)),
      pendingAmount: parseFloat(pendingAmount.toFixed(2)),
      disputeAmount: parseFloat(disputeAmount.toFixed(2))
    };
    
    // Format payments with URL
    payments = payments.map(payment => {
      const json = payment.toJSON();
      json.image = json.image ? `${url}${json.image}` : null;
      return json;
    });
    
    // Add env URL to profile_image
    const userJson = user.toJSON();
    userJson.profile_image = userJson.profile_image ? `${url}${userJson.profile_image}` : null;
    
    res.status(200).json({ 
      user: userJson, 
      kyc: formattedKyc, 
      reviews, 
      payments,
      paymentStats,
      amountStats
    });
  } catch (err) {
    console.error("Get user error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Refresh access token using refresh token
exports.refreshToken = async (req, res) => {
  const { error } = refreshTokenSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const { refreshToken } = req.body;

  try {
    // Verify the refresh token
    const tokenRecord = await verifyRefreshToken(refreshToken);
    
    if (!tokenRecord) {
      return res.status(401).json({ message: "Invalid or expired refresh token" });
    }

    const user = tokenRecord.user;
    
    // Get user roles
    const userWithRoles = await User.findByPk(user.id, {
      include: {
        model: Role,
        as: 'roles',
        attributes: ['name'],
        through: { attributes: [] }
      }
    });

    const roleNames = userWithRoles.roles.map(role => role.name);

    // Generate new access token
    const newAccessToken = jwt.sign(
      { id: user.id, email: user.email, roles: roleNames },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Token refreshed successfully",
      accessToken: newAccessToken,
      refreshToken: refreshToken // Return the same refresh token
    });

  } catch (err) {
    console.error("Refresh token error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Logout - revoke refresh token
exports.logout = async (req, res) => {
  const { error } = logoutSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const { refreshToken } = req.body;

  try {
    const revoked = await revokeRefreshToken(refreshToken);
    
    if (revoked) {
      res.status(200).json({ message: "Logged out successfully" });
    } else {
      res.status(400).json({ message: "Invalid refresh token" });
    }
  } catch (err) {
    console.error("Logout error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Logout from all devices - revoke all user tokens
exports.logoutAll = async (req, res) => {
  const userId = req.user.id; // Assuming middleware sets req.user

  try {
    const revoked = await revokeAllUserTokens(userId);
    
    if (revoked) {
      res.status(200).json({ message: "Logged out from all devices successfully" });
    } else {
      res.status(500).json({ message: "Failed to logout from all devices" });
    }
  } catch (err) {
    console.error("Logout all error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get user wallet balance
exports.getWalletBalance = async (req, res) => {
  const userId = req.user.id;

  try {
    const user = await User.findByPk(userId, {
      attributes: ['id', 'first_name', 'last_name', 'wallet']
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Wallet balance retrieved successfully",
      wallet: {
        userId: user.id,
        userName: `${user.first_name} ${user.last_name}`,
        balance: user.wallet || 0
      }
    });
  } catch (err) {
    console.error("Get wallet balance error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


exports.deleteUser = async (req, res) => {
  try {
    const { userId } = req.params; // post ID

    const user = await User.findOne({ where: { id:userId } });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await user.destroy(); // with paranoid: true, this is a soft delete

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getMonthSales = async (req, res) => {  
  try {
    // Monthly Sales
    const monthlySales = await Payment.findAll({
      attributes: [
        [fn('DATE_FORMAT', col('createdAt'), '%Y-%m'), 'month'],
        [fn('SUM', col('amount')), 'total_sales']
      ],
      where: { status: 'approved' },
      group: [fn('DATE_FORMAT', col('createdAt'), '%Y-%m')],
      order: [[fn('DATE_FORMAT', col('createdAt'), '%Y-%m'), 'ASC']],
      raw: true
    });

    // Yearly Sales
    const yearlySales = await Payment.findAll({
      attributes: [
        [fn('YEAR', col('createdAt')), 'year'],
        [fn('SUM', col('amount')), 'total_sales']
      ],
      where: { status: 'approved' },
      group: [fn('YEAR', col('createdAt'))],
      order: [[fn('YEAR', col('createdAt')), 'ASC']],
      raw: true
    });

    // Weekly Sales (ISO week format: Year-Week)
    const weeklySales = await Payment.findAll({
      attributes: [
        [fn('DATE_FORMAT', col('createdAt'), '%x-%v'), 'week'], 
        [fn('SUM', col('amount')), 'total_sales']
      ],
      where: { status: 'approved' },
      group: [fn('DATE_FORMAT', col('createdAt'), '%x-%v')],
      order: [[fn('DATE_FORMAT', col('createdAt'), '%x-%v'), 'ASC']],
      raw: true
    });

    // Recent Payments with User & Post info
    const recentPayments = await Payment.findAll({
      attributes: ['id', 'amount', 'status', 'createdAt'],
      include: [
        {
          model: User,
          as:'user',
          attributes: ['first_name', 'last_name', 'profile_image']
        },
        {
          model: Post,   
          as:'post',       
          attributes: ['title'] // Change 'title' to the actual column name for post name
        }
      ],
      where: { status: 'approved' },
      order: [['createdAt', 'DESC']],
      limit: 6
    });
    const bestSeller = await Payment.findOne({
      attributes: [
        'post_id',
        [fn('SUM', col('amount')), 'total_sales']
      ],
      where: { status: 'approved' },
      include: [
        {
          model: Post,
          as:"post",
          attributes: ['id', 'title'],
          include: [
            {
              model: User,              
              attributes: ['first_name', 'last_name', 'profile_image'],
            }
          ]
        }
      ],
      group: ['post_id'],
      order: [[fn('SUM', col('amount')), 'DESC']],
      raw: false
    });
    const payments = await Payment.findAll(); // no user filter

    // Count stats
    const paymentStats = {
      total: payments.length,
      pending: payments.filter(p => p.status === 'pending').length,
      approved: payments.filter(p => p.status === 'approved').length,
      declined: payments.filter(p => p.status === 'declined').length,
      dispute: payments.filter(p => p.status === 'dispute').length
    };

    // Amount stats
    const totalAmount = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
    const approvedAmount = payments
      .filter(p => p.status === 'approved')
      .reduce((sum, p) => sum + (p.amount || 0), 0);
    const pendingAmount = payments
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + (p.amount || 0), 0);
    const disputeAmount = payments
      .filter(p => p.status === 'dispute')
      .reduce((sum, p) => sum + (p.amount || 0), 0);

    const amountStats = {
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      approvedAmount: parseFloat(approvedAmount.toFixed(2)),
      pendingAmount: parseFloat(pendingAmount.toFixed(2)),
      disputeAmount: parseFloat(disputeAmount.toFixed(2))
    };
    res.json({
      monthlySales,
      yearlySales,
      weeklySales,
      recentPayments,
      bestSeller,
      paymentStats,
      amountStats
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to get sales data'+error.message });
  }
};
