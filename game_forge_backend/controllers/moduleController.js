const Module = require("../models/Module");
const RoleModule = require("../models/RoleModule");

exports.getModules = async (req, res) => {
  try {
    const modules = await Module.findAll();
    res.status(200).json(modules);
  } catch (error) {
    res.status(500).json({ message: "Error fetching modules", error });
  }
};

exports.createModule = async (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Module name is required' });
  }
  try {
    const newModule = await Module.create({ name, description });
    res.status(201).json({ message: 'Module created successfully', module: newModule });
  } catch (error) {
    res.status(500).json({ message: 'Error creating module', error });
  }
};

exports.updateModule = async (req, res) => {
  const { id } = req.params; // Assuming the module ID is passed as a URL parameter
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Module name is required' });
  }

  try {
    // Find the module by ID and update it
    const [updatedRows, updatedModule] = await Module.update(
      { name, description },
      { where: { id }, returning: true }
    );

    if (updatedRows === 0) {
      return res.status(404).json({ message: 'Module not found' });
    }

    res.status(200).json({ message: 'Module updated successfully', module: updatedModule[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error updating module', error });
  }
};

// Delete a module
exports.deleteModule = async (req, res) => {
  const { id } = req.params; // Assuming the module ID is passed as a URL parameter

  try {
    // Find and remove the module by ID
    const deletedModule = await Module.findByPk(id);

    if (!deletedModule) {
      return res.status(404).json({ message: 'Module not found.' });
    }

    const roleModuleEntries = await RoleModule.findAll({
      where: {
        module_id: id
      }
    });

    // Remove the associations from the role_modules table
    if (roleModuleEntries.length > 0) {
      // If the module is still referenced in role_modules, delete the associations manually
      await RoleModule.destroy({
        where: {
          module_id: id
        }
      });
    }

    // Now delete the module
    await deletedModule.destroy();

    res.status(200).json({ message: 'Module deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting module', error: error.message });
  }
};
