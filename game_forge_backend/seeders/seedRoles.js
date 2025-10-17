const Role = require('../models/Role');

const seedRoles = async () => {
  const defaultRoles = ['seller', 'buyer'];

  for (const roleName of defaultRoles) {
    const [role, created] = await Role.findOrCreate({
      where: { name: roleName },
    });

    if (created) {
      console.log(`✅ Role created: ${roleName}`);
    } else {
      console.log(`ℹ️ Role already exists: ${roleName}`);
    }
  }
};

module.exports = seedRoles;