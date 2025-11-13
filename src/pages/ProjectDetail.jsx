import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteProject, getProject } from '../services/project'
import Button from '../components/Button'
import styles from './ProjectDetail.module.css'
import { getInspirationsByProject } from '../services/inspiration'

const ProjectDetail = () => {
  const navigate = useNavigate()
  const [project, setProject] = useState(null)
  const [inspirations, setInpirations] = useState(null)
  const { id } = useParams()

  useEffect(() => {
    const fetchProject = async () => {
      const projectData = await getProject(id)
      setProject(projectData)
    }
    fetchProject()

    const fetchInspirations = async () => {
      const inspirationData = await getInspirationsByProject(id)
      setInpirations(inspirationData)
      console.log(inspirationData)
    }
    fetchInspirations()
  }, [id])

  if (!project) {
    return <div>Loading...</div>
  }

  const handleEdit = () => {
    navigate(`/projects/edit/${id}`)
  }
  const handleDelete = () => {
    deleteProject(id).then(e => navigate(`/projects`))
  }

  const handleAddInspiration = () => {
    navigate(`/projects/new-inspiration/${id}`)
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>{project.name}</h1>
      <p className={styles.description}>{project.description}</p>
      <div className={styles.section}>
        <h2 className={styles.subheading}>Project Details</h2>
        <p>
          <strong>Created:</strong>{' '}
          {new Date(project.createdAt).toLocaleDateString()}
        </p>
        <p>
          <strong>Last Updated:</strong>{' '}
          {new Date(project.updatedAt).toLocaleDateString()}
        </p>
      </div>
      <div className={styles.section}>
        <h2 className={styles.subheading}>Inspirations</h2>
        {inspirations && inspirations?.length > 0 ? (
          <ul className={styles.inspirationList}>
            {inspirations.map((inspiration) => (
              <li key={inspiration.id}>
                <Link to={`/projects/inspiration/${inspiration.id}`}>
                  {inspiration.id}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>No inspirations added yet.</p>
        )}
      </div>
      <div>
        <Button onClick={handleAddInspiration}>Add New Inspiration</Button>
      </div>
      <div className={styles.buttonContainer}>
        <Button className={styles.editButton} onClick={handleEdit}>Edit Project</Button>
        <Button className={styles.deleteButton} onClick={handleDelete}>Delete Project</Button>
      </div>
    </div>
  )
}

export default ProjectDetail
