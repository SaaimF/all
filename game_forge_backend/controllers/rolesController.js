const User = require('../models/User');
const Role = require('../models/Role');
const { Sequelize } = require('sequelize');
const Module = require('../models/Module');

 const getRoles = async (req, res) => {
    try {
      const roles = await Role.findAll({
        where: {
          name: {
            [Sequelize.Op.notIn]: ["superadmin"], // Exclude admin and superadmin
          },
        },
      });
        res.status(200).json(roles);
      } catch (error) {
        res.status(500).json({ message: "Error fetching roles", error:error.message });
      }
  };

   const createRole = async (req, res) => {
    const { name } = req.body;
  
    if (!name ) {
      return res.status(400).json({ message: 'Role name is required required' });
    }
  
    try {
      const contact = Role.create({ name, email, message });
      await contact.save();
      res.status(201).json({ message: 'Role message saved successfully', contact });
    } catch (error) {
      res.status(500).json({ message: 'Error saving role message', error: error.message || error  });
    }
  };

   const getRoleById = async (req, res) => {
    const { id } = req.params;
  
    try {
      const role = await Role.findByPk(id, {
        include: [
          {
            model: Module,
            as: "modules", // Alias for the association
            attributes: ["id"], // Only retrieve the 'id' of the modules
            through: {
              attributes: [], // Exclude the through table data
            },
          },
        ],
      });

    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }

    // Extract module IDs from the associated RoleModule entries
    const moduleIds = role.modules.map((module) => module.id);

    res.status(200).json({ role, moduleIds });
    } catch (error) {
      res.status(500).json({ message: "Error retrieving role", error });
    }
  };
  module.exports = {
    getRoles,
    createRole,
    getRoleById,
  };