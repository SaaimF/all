const metaData = require('../models/metaData');

exports.createMeta = async (req, res) => {
  try {
    const { key, value } = req.body;

    const meta = await metaData.create({ key, value });

    res.status(201).json({ message: 'Metadata created successfully', meta });
  } catch (error) {
    console.error('Error creating metadata:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getAllMeta = async (req, res) => {
  try {
    const metaList = await metaData.findAll();
    res.status(200).json({ meta: metaList });
  } catch (error) {
    console.error('Error fetching metadata:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


exports.getMetaById = async (req, res) => {
  try {
    const { id } = req.params;
    const meta = await metaData.findByPk(id);

    if (!meta) {
      return res.status(404).json({ message: 'Metadata not found' });
    }

    res.status(200).json({ meta });
  } catch (error) {
    console.error('Error fetching metadata by ID:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateMeta = async (req, res) => {
  try {
    const { id } = req.params;
    const { key, value } = req.body;

    const meta = await metaData.findByPk(id);
    if (!meta) {
      return res.status(404).json({ message: 'Metadata not found' });
    }

    meta.key = key ?? meta.key;
    meta.value = value ?? meta.value;

    await meta.save();

    res.status(200).json({ message: 'Metadata updated successfully', meta });
  } catch (error) {
    console.error('Error updating metadata:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteMeta = async (req, res) => {
  try {
    const { id } = req.params;

    const meta = await metaData.findByPk(id);
    if (!meta) {
      return res.status(404).json({ message: 'Metadata not found' });
    }

    await meta.destroy();
    res.status(200).json({ message: 'Metadata deleted successfully' });
  } catch (error) {
    console.error('Error deleting metadata:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
