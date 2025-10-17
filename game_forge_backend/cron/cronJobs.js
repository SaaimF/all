const cron = require('node-cron');
const Dispute = require('../models/Dispute');
const { Op } = require('sequelize');

cron.schedule('*/5 * * * *', async () => {  // runs every 5 minutes
  const now = new Date();
  await Dispute.update(
    { status: 'expired' },
    { where: { status: { [Op.ne]: 'expired' }, expiresAt: { [Op.lt]: now } } }
  );
  console.log('[CRON] Expired disputes updated');
});