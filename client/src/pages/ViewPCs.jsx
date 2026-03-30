import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
import '../css/ViewPC.css'
import { deletePC, getAllPCs } from '../services/PCsAPI'

const ViewPCs = () => {
    const [pcs, setPcs] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchPCs = async () => {
            try {
                const data = await getAllPCs()
                setPcs(data)
            } catch (err) {
                setError(err.message)
            }
        }

        fetchPCs()
    }, [])

    const formatPrice = (value) => {
        const amount = Number(value)
        if (Number.isNaN(amount)) return '$0.00'
        return `$${amount.toFixed(2)}`
    }

    const handleDelete = async (id) => {
        const shouldDelete = window.confirm('Delete this PC build?')
        if (!shouldDelete) return

        try {
            await deletePC(id)
            setPcs((prev) => prev.filter((pc) => pc.id !== id))
        } catch (err) {
            setError(err.message)
        }
    }
    
    return (
        <div className='view-pcs-page'>
            <main className='pc-list-container'>
                <h2>Created PCs</h2>

                {error && <p className='error-message'>! {error}</p>}

                {!error && pcs.length === 0 && (
                    <p className='empty-message'>No PCs created yet.</p>
                )}

                {pcs.map((pc) => (
                    <article className='pc-row' key={pc.id}>
                        <div className='pc-row-content'>
                            <h3>{pc.name}</h3>
                            <p> CPU: {pc.cpu} </p>
                            <p> GPU: {pc.gpu} </p>
                            <p> RAM: {pc.ram} </p>
                            <p> Storage: {pc.storage} </p>
                            <p> Case: {pc.pc_case} </p>
                            <p className='pc-price'>Total: {formatPrice(pc.price)}</p>
                        </div>

                        <div className='pc-row-actions'>
                            <Link to={`/custompcs/${pc.id}`} role='button'>
                                Details
                            </Link>
                            <Link to={`/edit/${pc.id}`} role='button'>
                                Edit
                            </Link>
                            <button type='button' onClick={() => handleDelete(pc.id)}>
                                Delete
                            </button>
                        </div>
                    </article>
                ))}
            </main>
        </div>
    )
}

export default ViewPCs