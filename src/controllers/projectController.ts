import { Request, Response } from 'express'
import Project from '../models/Project'

export const getProjects = async (req: Request, res: Response) => {
  try {
    const featured = req.query.featured === 'true'
    const query = featured ? { featured: true } : {}
    const projects = await Project.find(query).sort({ order: 1, createdAt: -1 })
    res.json(projects)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' })
  }
}

export const getProjectById = async (req: Request, res: Response) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) {
      return res.status(404).json({ error: 'Project not found' })
    }
    res.json(project)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' })
  }
}

export const createProject = async (req: Request, res: Response) => {
  try {
    const { title, description, shortDescription, technologies, category, githubUrl, demoUrl, featured } =
      req.body

    const project = new Project({
      title,
      description,
      shortDescription,
      technologies,
      category,
      githubUrl,
      demoUrl,
      featured,
      images: Array.isArray(req.files) ? req.files.map((f: Express.Multer.File) => `/uploads/${f.filename}`) : [],
    })

    await project.save()
    res.status(201).json(project)
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' })
  }
}

export const updateProject = async (req: Request, res: Response) => {
  try {
    const { title, description, shortDescription, technologies, category, githubUrl, demoUrl, featured } =
      req.body

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        shortDescription,
        technologies,
        category,
        githubUrl,
        demoUrl,
        featured,
        ...(Array.isArray(req.files) && {
          images: req.files.map((f: Express.Multer.File) => `/uploads/${f.filename}`),
        }),
      },
      { new: true }
    )

    if (!project) {
      return res.status(404).json({ error: 'Project not found' })
    }

    res.json(project)
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' })
  }
}

export const deleteProject = async (req: Request, res: Response) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id)
    if (!project) {
      return res.status(404).json({ error: 'Project not found' })
    }
    res.json({ message: 'Project deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' })
  }
}
