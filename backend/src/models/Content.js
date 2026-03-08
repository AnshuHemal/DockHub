import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['game', 'application', 'movie', 'series', 'tool'],
    default: 'game'
  },
  category: {
    type: String,
    required: true
  },
  coverImage: {
    type: String,
    required: true
  },
  screenshots: [String],
  downloadUrl: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: true
  },
  version: {
    type: String,
    required: true
  },
  publisher: {
    type: String,
    required: true
  },
  releaseDate: {
    type: Date,
    required: true
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  tags: [String],
  featured: {
    type: Boolean,
    default: false
  },
  active: {
    type: Boolean,
    default: true
  },
  downloads: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

contentSchema.index({ title: 'text', description: 'text' });
contentSchema.index({ type: 1, category: 1 });
contentSchema.index({ featured: 1 });

export default mongoose.model('Content', contentSchema);
