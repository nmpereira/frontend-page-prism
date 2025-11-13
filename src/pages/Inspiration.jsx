import React, { useEffect, useState } from 'react'
import { getInspiration } from '../services/inspiration'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button'
import styles from "./Inspiration.module.css"

function Inspiration() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [inspiration, setInpiration] = useState(null)
    const [summary, setSummary] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchInspiration = async () => {
            const inspirationData = await getInspiration(id)
            setInpiration(inspirationData)
            console.log(inspirationData)
        }
        fetchInspiration()
    }, [id])

    if (!inspiration) {
        return <div>Loading...</div>
    }

    const generateAISummary = async () => {
        setSummary(null)
        setLoading(true)
        const response = await fetch(`http://localhost:11434/api/generate`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify({
                model: "tinyllama",
                prompt: `Generate a summary of the following website metadata: ${JSON.stringify(inspiration.websiteMetadata)}`,
                stream: true
            }),
        })

        const result = await response.text()
        setSummary(result)
        setLoading(false)
    }

    return (
        <div className={styles.inspirationForm}>
            {inspiration?.screenshot_uri && (
                <img alt="inspiration image" src={inspiration.screenshot_uri} className={styles.image}></img>
            )}
            {inspiration.websiteMetadata &&
                <div>
                    {Object.keys(inspiration.websiteMetadata)?.map((key, i, array) => (
                        <p key={i}>
                            {key}: {Object.values(inspiration.websiteMetadata)[i]}
                        </p>
                    ))}
                </div>
            }
            <Button onClick={() => navigate(-1)} className={styles.buttons}>Back</Button>

            <Button onClick={generateAISummary} className={styles.buttons}>Generate AI Summary</Button>
            {loading ?? <p>loading...</p>}
            {summary && <div dangerouslySetInnerHTML={{ __html: summary }}></div>}
        </div>
    )
}

export default Inspiration
