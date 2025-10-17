const sequelize = require('../db');

async function addWalletToUsers() {
  try {
    // Add wallet column to users table
    await sequelize.query(`
      ALTER TABLE users 
      ADD COLUMN wallet FLOAT NOT NULL DEFAULT 0.0
    `);
    
    console.log('Successfully added wallet column to users table');
  } catch (error) {
    console.error('Error adding wallet column:', error);
    throw error;
  }
}

async function removeWalletFromUsers() {
  try {
    // Remove wallet column from users table
    await sequelize.query(`
      ALTER TABLE users 
      DROP COLUMN wallet
    `);
    
    console.log('Successfully removed wallet column from users table');
  } catch (error) {
    console.error('Error removing wallet column:', error);
    throw error;
  }
}

// Export functions for manual execution
module.exports = {
  up: addWalletToUsers,
  down: removeWalletFromUsers
};

// If this file is run directly, execute the migration
if (require.main === module) {
  addWalletToUsers()
    .then(() => {
      console.log('Migration completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration failed:', error);
      process.exit(1);
    });
}
