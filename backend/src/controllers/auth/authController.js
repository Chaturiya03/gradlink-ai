const User = require('../../models/User');
const generateToken = require('../../utils/generateToken');

const sendAuthResponse = (res, statusCode, user) => {
  res.status(statusCode).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      graduationYear: user.graduationYear,
      college: user.college,
      phone: user.phone,
      skills: user.skills,
      bio: user.bio
    },
    token: generateToken(user._id)
  });
};

const registerStudent = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      department,
      graduationYear,
      college,
      phone,
      skills,
      bio
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: 'student',
      department,
      graduationYear,
      college,
      phone,
      skills,
      bio
    });

    sendAuthResponse(res, 201, user);
  } catch (error) {
    next(error);
  }
};

const loginStudent = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (user.role !== 'student') {
      return res.status(403).json({ message: 'Only student accounts can log in here' });
    }

    sendAuthResponse(res, 200, user);
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res) => {
  res.json({ user: req.user });
};

const updateProfile = async (req, res, next) => {
  try {
    const allowedUpdates = [
      'name',
      'department',
      'graduationYear',
      'college',
      'phone',
      'skills',
      'bio'
    ];

    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        req.user[field] = req.body[field];
      }
    });

    const updatedUser = await req.user.save();
    res.json({ user: updatedUser });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerStudent,
  loginStudent,
  getProfile,
  updateProfile
};
