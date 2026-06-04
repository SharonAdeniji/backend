import express from 'express'
import { getProjects, getProjectById, createProject, updateProject, deleteProject } from '../controllers/projectController'
import { authMiddleware } from '../middleware/auth'
import { upload } from '../middleware/upload'

const router = express.Router()

router.get('/', getProjects)
router.get('/:id', getProjectById)
router.post('/', authMiddleware, upload.array('images'), createProject)
router.put('/:id', authMiddleware, upload.array('images'), updateProject)
router.delete('/:id', authMiddleware, deleteProject)

export default router
