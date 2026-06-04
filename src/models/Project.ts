import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    shortDescription: String,
    images: [String],
    technologies: [String],
    githubUrl: String,
    demoUrl: String,
    category: {
      type: String,
      enum: ['web', 'design', 'photography', 'opensource'],
      required: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: Number,
  },
  { timestamps: true }
)

export default mongoose.model('Project', projectSchema)
