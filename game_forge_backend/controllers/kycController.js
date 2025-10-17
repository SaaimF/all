const Kyc = require('../models/Kyc');
const Role = require('../models/Role.js');
const User = require('../models/User');
const sendMail = require('../utils/mailService.js');
const {kycSchema} = require('../validation/kycValidation.js');

exports.submitKyc = async (req, res) => {
  const { error } = kycSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  
  const userId = req.user.id;
  const {
    documentNumber,
    accountName,
    accountNumber,
    bankName,
    dob,
    branchCode,    
    address,
    accountType
  } = req.body;

  try {
      const user = await User.findByPk(userId, {
      include: {
        model: Role,
        as: 'roles', // must match your association alias
        attributes: ['name'],
      },
    });

    if (!user) return res.status(404).json({ message: "User not found" });
    const existing = await Kyc.findOne({ where: { userId } });
    if (existing) return res.status(400).json({ message: 'KYC already submitted' });
        

    const files = req.files || {};
    if (!files.frontImage?.[0] || !files.backImage?.[0] || !files.profileImage?.[0]) {
      return res.status(400).json({ message: "All images (front, back, profile, card) are required" });
    }    
    const kyc = await Kyc.create({
      userId,
      documentNumber,
      frontImage:  ("/uploads/kyc/" + files.frontImage?.[0]?.filename) || null,
      backImage: ("/uploads/kyc/" + files.backImage?.[0]?.filename) || null,            
      profileImage: ("/uploads/kyc/" + files.profileImage?.[0]?.filename) || null,
      accountName,
      accountNumber,
      bankName,
      dob,
      address,
      branchCode,
      accountType,
      status:'pending'
    });  
    await sendMail({
      to: user.email,
      subject: 'KYC Request',
      text: `Dear ${user.first_name},\n\nYour KYC Request has been send.`
    });
    res.status(201).json({ message: 'KYC submitted', kyc });

  } catch (err) {
    console.error('KYC submission failed:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.adminUpdateKycStatus = async (req, res) => {
  const { id } = req.params; // KYC record ID
  const { status, rejectionReason } = req.body;

  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    const kyc = await Kyc.findByPk(id);
    if (!kyc) return res.status(404).json({ message: 'KYC record not found' });
    if (kyc.status === "rejected") {
      return res.status(404).json({ message: "KYC can't update as it's rejected" });
    }


    kyc.status = status;
    kyc.rejectionReason = status === 'rejected' ? rejectionReason : null;

    let msg = `KYC ${status}`;

    if (status === 'approved') {
      const user = await User.findByPk(kyc.userId);
      if (!user) return res.status(404).json({ message: 'User not found' });

      const sellerRole = await Role.findOne({ where: { name: 'seller' } });
      if (!sellerRole) return res.status(500).json({ message: "Seller role not found in system" });

      const existingRoles = await user.getRoles({ where: { id: sellerRole.id } });

      if (existingRoles.length === 0) {
        await user.addRole(sellerRole);
        msg += ' and seller role assigned';
        await sendMail({
          to: user.email,
          subject: 'KYC Approved',
          text: `Dear ${user.first_name},\n\nYour KYC has been approved. You are now a verified seller on our platform.\n\nBest Regards,\nTeam`
        });
      } else {
        msg += ' (seller role already assigned)';
      }
    }

    await kyc.save();

    res.json({ message: msg });
  } catch (err) {
    console.error("KYC admin update error:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getAllKyc = async (req, res) => {
  try {
    const kycs = await Kyc.findAll();
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    const formattedKycs = kycs.map(kyc => {
      return {
        ...kyc.toJSON(),
        profileImage: kyc.profileImage ? `${url}${kyc.profileImage}` : null,
        frontImage: kyc.frontImage ? `${url}${kyc.frontImage}` : null,
        backImage: kyc.backImage ? `${url}${kyc.backImage}` : null
      };
    });
    res.status(200).json({ kycs: formattedKycs });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getAllKycApp = async (req, res) => {
  try {
    const kycs = await Kyc.findAll({where :{status:"approved"},include: [
      {
        model: User,
        as: "user", // transaction owner
        attributes: ["first_name", "last_name","profile_image"]
      },
    ]});
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
   const formattedKycs = kycs.map(kyc => {
  const json = kyc.toJSON();

  // add baseUrl to KYC images
  json.profileImage = json.profileImage ? `${url}${json.profileImage}` : null;
  json.frontImage   = json.frontImage   ? `${url}${json.frontImage}`   : null;
  json.backImage    = json.backImage    ? `${url}${json.backImage}`    : null;

  // add baseUrl to User.profile_image
  if (json.user && json.user.profile_image) {
    json.user.profile_image = `${url}${json.user.profile_image}`;
  }

  return json;
});
    res.status(200).json({ kycs: formattedKycs });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
exports.getAllKycDec = async (req, res) => {
  try {
    const kycs = await Kyc.findAll({where :{status:"rejected"},include: [
      {
        model: User,
        as: "user", // transaction owner
        attributes: ["first_name", "last_name"]
      },
    ] });
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    const formattedKycs = kycs.map(kyc => {
  const json = kyc.toJSON();

  // add baseUrl to KYC images
  json.profileImage = json.profileImage ? `${url}${json.profileImage}` : null;
  json.frontImage   = json.frontImage   ? `${url}${json.frontImage}`   : null;
  json.backImage    = json.backImage    ? `${url}${json.backImage}`    : null;

  // add baseUrl to User.profile_image
  if (json.user && json.user.profile_image) {
    json.user.profile_image = `${url}${json.user.profile_image}`;
  }

  return json;
});
    res.status(200).json({ kycs: formattedKycs });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
exports.getAllKycPen = async (req, res) => {
  try {
    const kycs = await Kyc.findAll({where :{status:"pending"},include: [
      {
        model: User,
        as: "user", // transaction owner
        attributes: ["first_name", "last_name"]
      },
    ] });
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    const formattedKycs = kycs.map(kyc => {
      const json = kyc.toJSON();

      // add baseUrl to KYC images
      json.profileImage = json.profileImage ? `${url}${json.profileImage}` : null;
      json.frontImage   = json.frontImage   ? `${url}${json.frontImage}`   : null;
      json.backImage    = json.backImage    ? `${url}${json.backImage}`    : null;

      // add baseUrl to User.profile_image
      if (json.user && json.user.profile_image) {
        json.user.profile_image = `${url}${json.user.profile_image}`;
      }

      return json;
    });
    res.status(200).json({ kycs: formattedKycs });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getKycById = async (req, res) => {
  try {
    const kyc = await Kyc.findByPk(req.params.id);
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    if (!kyc) return res.status(404).json({ message: "KYC not found" });
    const formattedKyc = {
      ...kyc.toJSON(),
      frontImage: kyc.frontImage ? `${url}${kyc.frontImage}` : null,
      profileImage: kyc.profileImage ? `${url}${kyc.profileImage}` : null,
      backImage: kyc.backImage ? `${url}${kyc.backImage}` : null
    };
    res.status(200).json({ kyc: formattedKyc });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};