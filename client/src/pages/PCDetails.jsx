import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import '../App.css'
import '../css/PCDetails.css'
import { deletePC, getPCById } from '../services/PCsAPI'

const PCDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [pc, setPc] = useState(null)
    const [error, setError] = useState('')
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        const fetchPC = async () => {
            try {
                const data = await getPCById(id)
                if (!data) {
                    setError('PC not found.')
                    return
                }
                setPc(data)
            } catch (err) {
                setError(err.message)
            }
        }

        fetchPC()
    }, [id])

    const formatPrice = (value) => {
        const amount = Number(value)
        if (Number.isNaN(amount)) return '$0.00'
        return `$${amount.toFixed(2)}`
    }

    const getOptionImage = (label, value) => {
        return `https://placehold.co/500x280/1f2937/f9fafb?text=${encodeURIComponent(`${label}: ${value}`)}`
    }

    const optionRows = pc
        ? [
              { label: 'CPU', value: pc.cpu },
              { label: 'GPU', value: pc.gpu },
              { label: 'RAM', value: pc.ram },
              { label: 'Storage', value: pc.storage },
              { label: 'Case', value: pc.pc_case }
          ]
        : []

    const handleDelete = async () => {
        if (!window.confirm('Delete this build?')) return

        try {
            setIsDeleting(true)
            await deletePC(id)
            navigate('/custompcs')
        } catch (err) {
            setError(err.message)
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <div className='pc-details-page'>
            <main className='pc-details-container'>
                <h2>PC Details</h2>

                {error && <p className='error-message'>{error}</p>}

                {!error && !pc && <p>Loading build...</p>}

                {pc && (
                    <>
                        <section className='pc-summary'>
                            <h3>{pc.name}</h3>
                            <p className='pc-price'>Total: {formatPrice(pc.price)}</p>
                        </section>

                        <section className='pc-option-grid'>
                            {optionRows.map((option) => (
                                <article key={option.label} className='pc-option-card'>
                                    <img
                                        src={getOptionImage(option.label, option.value)}
                                        alt={`${option.label} selected option`}
                                        loading='lazy'
                                    />
                                    <h4>{option.label}</h4>
                                    <p>{option.value}</p>
                                </article>
                            ))}
                        </section>

                        <section className='pc-details-actions'>
                            <Link to={`/edit/${id}`} role='button'>
                                Edit
                            </Link>
                            <button type='button' onClick={handleDelete} disabled={isDeleting}>
                                {isDeleting ? 'Deleting...' : 'Delete'}
                            </button>
                        </section>
                    </>
                )}
            </main>
        </div>
    )
}

export default PCDetails