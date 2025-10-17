const { Op } = require('sequelize');
const SellerGameAccount = require('../models/SellerGameAccount');
const Payment = require('../models/payment');
const { gameAccSchema } = require('../validation/gameAccValidation');
const Post = require('../models/Post');

exports.createAccount = async (req, res) => {
  try {
    const { error } = gameAccSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { username, password,payment_id } = req.body;    
    const user_id = req.user.id;    
    const existing = await SellerGameAccount.findOne({
      where: {
        [Op.or]: [
          { username },          
        ]
      }
    });
    if (existing) {
      return res.status(400).json({ message: "Username already registered" });
    }
    // Check if post exists
    const payment = await Payment.findByPk(payment_id);
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    
    if (payment.status !== "approved") {
      return res.status(400).json({ message: "Payment is not approved" });
    }
    const account = await SellerGameAccount.create({ username, password, payment_id, user_id });
    res.status(201).json(account);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAccounts = async (req, res) => {
  try {
    const accounts = await SellerGameAccount.findAll();
    res.status(200).json(accounts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getAccountById = async (req, res) => {
  try {
    const user_id = req.user.id;

    const account = await SellerGameAccount.findByPk(req.params.id);
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    const payment = await Payment.findOne({ where: { user_id } });
    if (!payment) {
      return res.status(404).json({ message: 'User is not associated to Payment!' });
    }

    if (payment.status !== 'approved') {
      return res.status(403).json({ message: 'Payment not approved' });
    }

    // At this point, payment exists and is approved
    return res.status(200).json(account);

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getUserAccountById = async (req, res) => {
  try {
    const user_id = req.user.id;
    const payment_id=req.params.payment_id
    const account = await SellerGameAccount.findOne({where:{payment_id},
    include:[
       { model: Payment, as: 'payment', attributes: ['id', 'post_id'] },
    ]});
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    const payment = await Payment.findOne({ where: { id:account.payment.id,user_id } });
    const post = await Post.findOne({ where: { id:account.payment.post_id,user_id } });
    if (!payment && !post) {
      return res.status(404).json({ message: 'User is not associated to Payment or Post!',post });
    }

    if (payment.status !== 'approved') {
      return res.status(403).json({ message: 'Payment not approved' });
    }

    // At this point, payment exists and is approved
    return res.status(200).json(account);

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.updateAccount = async (req, res) => {
  try {
    const { username, password } = req.body;
    const account = await SellerGameAccount.findByPk(req.params.id);
    if (!account) return res.status(404).json({ message: 'Account not found' });
    await account.update({ username, password });
    res.status(200).json(account);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteAccount = async (req, res) => {
  try {
    const account = await SellerGameAccount.findByPk(req.params.id);
    if (!account) return res.status(404).json({ message: 'Account not found' });
    await account.destroy();
    res.status(200).json({ message: 'Account deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
