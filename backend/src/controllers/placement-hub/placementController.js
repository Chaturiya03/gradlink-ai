const Placement = require('../../models/Placement');

const createPlacement = async (req, res, next) => {
  try {
    const placement = await Placement.create({
      ...req.body,
      postedBy: req.user._id
    });

    res.status(201).json(placement);
  } catch (error) {
    next(error);
  }
};

const getPlacements = async (req, res, next) => {
  try {
    const placements = await Placement.find()
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(placements);
  } catch (error) {
    next(error);
  }
};

const getPlacementById = async (req, res, next) => {
  try {
    const placement = await Placement.findById(req.params.id).populate('postedBy', 'name email');

    if (!placement) {
      return res.status(404).json({ message: 'Placement not found' });
    }

    res.json(placement);
  } catch (error) {
    next(error);
  }
};

const updatePlacement = async (req, res, next) => {
  try {
    const placement = await Placement.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!placement) {
      return res.status(404).json({ message: 'Placement not found' });
    }

    res.json(placement);
  } catch (error) {
    next(error);
  }
};

const deletePlacement = async (req, res, next) => {
  try {
    const placement = await Placement.findById(req.params.id);

    if (!placement) {
      return res.status(404).json({ message: 'Placement not found' });
    }

    await placement.deleteOne();
    res.json({ message: 'Placement deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPlacement,
  getPlacements,
  getPlacementById,
  updatePlacement,
  deletePlacement
};
