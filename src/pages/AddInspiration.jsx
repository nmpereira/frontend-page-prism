import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import { updateProject } from '../services/project'
import styles from './AddInspiration.module.css'
import clsx from 'clsx'
import { createInspiration } from '../services/inspiration'
import { getMetadata, getScreenshot } from '../utils/api'

function AddInspiration() {
    const { id: projectId } = useParams()
    const navigate = useNavigate()
    const [url, setUrl] = useState('')
    const [notes, setNotes] = useState('')
    const [screenshotUri, setScreenshotUri] = useState(null)
    const [metadata, setMetadata] = useState(null)
    const [error, setError] = useState(null)

    const onGetData = async () => {
        try {
            if (!url) {
                setError('No Url provided')
                return
            }
            const screenshotResponse = await getScreenshot(url)
            setScreenshotUri(screenshotResponse)

            const metadataResponse = await getMetadata(url)
            setMetadata(metadataResponse)

            console.log(metadataResponse)
        } catch (error) {
            console.error(error)
            setError(error)
            return
        }
    }

    const handleCreateInspiration = async () => {
        if (!projectId) {
            setError('No project id provided')
            return
        }
        if (!url) {
            setError('No Url provided')
            return
        }

        if (!screenshotUri) {
            setError('No Screenshot provided')
            return
        }

        if (!metadata) {
            setError('No metadata provided')
            return
        }


        const newInspiration = await createInspiration({
            projectId,
            notes,
            screenshot_uri: screenshotUri,
            websiteMetadata: metadata,
        }).then((inspiration) =>
            navigate(`/projects/inspiration/${inspiration.id}`)
        )
    }

    return (
        <div className={styles.projectFormContainer}>
            <div className={styles.projectForm}>
                <h2 className={styles.title}>Add new inspiration</h2>
                <Input
                    title={'URL'}
                    type={'text'}
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />
                <Input
                    title={'Notes'}
                    type={'text'}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                />
                {error && <p className={styles.errorText}>{error}</p>}

                <Button onClick={onGetData} className={styles.submitButton}>
                    Get Data
                </Button>

                <Button
                    onClick={handleCreateInspiration}
                    className={clsx(styles.submitButton)}
                >
                    Submit
                </Button>
            </div>

            <div className={styles.imageContainer}>
                {screenshotUri && <img alt="fetched image" src={screenshotUri} />}
            </div>

            <div className={styles.metadataContainer}>
                {metadata &&
                    Object.keys(metadata)?.map((key, i, array) => (
                        <p>{key}: {Object.values(metadata)[i]}</p>
                    ))
                }
            </div>

        </div>
    )
}

export default AddInspiration