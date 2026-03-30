import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
  },
  username: {
    type: String,
    required: function() { return !this.provider; }, // required only if provider is not set
    unique: true,
    sparse: true, // allows multiple null/undefined usernames
  },
  password: {
    type: String,
    required: function() { return !this.provider; }, // required only if provider is not set
    minlength: 6,
    select: false,
  },
  phone: {
    type: String,
    required: function() { return !this.provider; }, // required only if provider is not set
  },
  role: {
    type: String,
    enum: ['landlord', 'tenant'],
    default: 'tenant',
  },
  provider: {
    type: String,
    enum: ['local', 'google'],
    default: 'local',
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving only for local users
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || this.provider !== 'local') {
    return next();
  }

  const salt = await bcryptjs.genSalt(10);
  this.password = await bcryptjs.hash(this.password, salt);
});

// Method to compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
  if (this.provider !== 'local') return false; // Google users don't have a password
  return await bcryptjs.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;