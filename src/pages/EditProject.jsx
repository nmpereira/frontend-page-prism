import React, { useState } from 'react'
import styles from "./EditProject.module.css"
import Input from '../components/Input'
import Button from '../components/Button'
import { updateProject } from '../services/project'
import { useNavigate, useParams } from 'react-router-dom'

function EditProject() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [name, setName] = useState('')

    const onFormSubmit = () => {
        updateProject(id, {
            name
        }).then(e => navigate(`/projects/${id}`))
    }

    return (
        <div className={styles.projectForm}>
            <h2 className={styles.title}>EditProject</h2>
            <Input title={"name"} type={"text"} value={name} onChange={(e) => setName(e.target.value)} />
            <Button onClick={onFormSubmit}>Submit</Button>
        </div>
    )
}

export default EditProject
