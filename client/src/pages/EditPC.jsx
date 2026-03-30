import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import '../App.css'
import '../css/EditPC.css'
import { getPCById, updatePC } from '../services/PCsAPI'
import getOptionImage from '../utilities/optionImages'
import { isCpuGpuCompatible } from '../utilities/compatibility'

const CPU_OPTIONS = [
    { value: 'Intel Core i3-12100F', price: 100 },
    { value: 'AMD Ryzen 5 5600X', price: 420 },
    { value: 'Intel Core i7-13700K', price: 750 },
    { value: 'AMD Ryzen 9 7950X', price: 1100 }
]

const GPU_OPTIONS = [
    { value: 'AMD RX 6500 XT', price: 150 },
    { value: 'NVIDIA RTX 4060', price: 480 },
    { value: 'AMD RX 7800 XT', price: 820 },
    { value: 'NVIDIA RTX 4090', price: 1300 }
]

const RAM_OPTIONS = [
    { value: '4 GB', price: 15 },
    { value: '8 GB', price: 30 },
    { value: '16GB', price: 60 },
    { value: '32GB', price: 110 }
]

const STORAGE_OPTIONS = [
    { value: '512GB', price: 50 },
    { value: '1TB', price: 90 },
    { value: '2TB', price: 160 }
]

const CASE_OPTIONS = [
    { value: 'Airflow Case', price: 70 },
    { value: 'RGB Glass Case', price: 120 }
]

const getOptionPrice = (value, options) => {
    const match = options.find((option) => option.value === value)
    return match ? match.price : 0
}

const getCompatibilityMessage = (cpu, gpu) => {
    return `GPU too slow for CPU. ${cpu} is not compatible with ${gpu}.`
}

const EditPC = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [error, setError] = useState('')
    const [showCompatibilityError, setShowCompatibilityError] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [pcForm, setPcForm] = useState({
        name: '',
        cpu: '',
        gpu: '',
        ram: '',
        storage: '',
        pc_case: ''
    })

    useEffect(() => {
        const loadPC = async () => {
            try {
                const data = await getPCById(id)
                if (!data) {
                    setError('PC not found.')
                    return
                }

                setPcForm({
                    name: data.name || '',
                    cpu: data.cpu || '',
                    gpu: data.gpu || '',
                    ram: data.ram || '',
                    storage: data.storage || '',
                    pc_case: data.pc_case || ''
                })
            } catch (err) {
                setError(err.message)
            } finally {
                setIsLoading(false)
            }
        }

        loadPC()
    }, [id])

    const totalPrice = useMemo(() => {
        return (
            getOptionPrice(pcForm.cpu, CPU_OPTIONS) +
            getOptionPrice(pcForm.gpu, GPU_OPTIONS) +
            getOptionPrice(pcForm.ram, RAM_OPTIONS) +
            getOptionPrice(pcForm.storage, STORAGE_OPTIONS) +
            getOptionPrice(pcForm.pc_case, CASE_OPTIONS)
        )
    }, [pcForm])

    const canSubmit = pcForm.name.trim() !== '' && pcForm.cpu !== '' && pcForm.gpu !== ''
    const hasValidCompatibility = isCpuGpuCompatible(pcForm.cpu, pcForm.gpu)

    const formatPrice = (value) => `$${Number(value).toFixed(2)}`

    const handleChange = (event) => {
        const { name, value } = event.target
        setPcForm((prev) => {
            const next = { ...prev, [name]: value }

            if ((name === 'cpu' || name === 'gpu') && next.cpu && next.gpu && !isCpuGpuCompatible(next.cpu, next.gpu)) {
                const message = getCompatibilityMessage(next.cpu, next.gpu)
                setError(message)
                setShowCompatibilityError(true)
                window.alert(message)
            } else if (error && isCpuGpuCompatible(next.cpu, next.gpu)) {
                setError('')
                setShowCompatibilityError(false)
            }

            return next
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        setShowCompatibilityError(false)

        if (!canSubmit) {
            setError('Name, CPU, and GPU are required before saving.')
            return
        }

        if (!hasValidCompatibility) {
            setError(getCompatibilityMessage(pcForm.cpu, pcForm.gpu))
            setShowCompatibilityError(true)
            return
        }

        try {
            setIsSaving(true)
            await updatePC(id, {
                ...pcForm,
                price: totalPrice
            })
            navigate('/custompcs')
        } catch (err) {
            setError(err.message)
        } finally {
            setIsSaving(false)
        }
    }

    if (isLoading) {
        return (
            <div className='edit-pc-page'>
                <main className='edit-pc-container'>
                    <p>Loading build...</p>
                </main>
            </div>
        )
    }
    
    return (
        <div className='edit-pc-page'>
            <main className='edit-pc-container'>
                {error && (
                    <p className='error-message'>
                        ! {showCompatibilityError ? (
                            <>
                                <span className='error-keyword'>GPU</span> TOO SLOW FOR <span className='error-keyword'>CPU</span>.{' '}
                                <span className='error-keyword'>{pcForm.cpu}</span> IS NOT COMPATIBLE WITH{' '}
                                <span className='error-keyword'>{pcForm.gpu}</span>.
                            </>
                        ) : (
                            error
                        )}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <section className='edit-header-row'>
                        <h2>Edit PC</h2>
                        <button className='edit-submit-btn' type='submit' disabled={!canSubmit || !hasValidCompatibility || isSaving}>
                            {isSaving ? 'Saving...' : 'Create'}
                        </button>
                    </section>

                    <section className='edit-top-row'>
                        <div className='main-options'>
                            <div className='option-block'>
                                <label htmlFor='cpu'>CPU</label>
                                <select id='cpu' name='cpu' value={pcForm.cpu} onChange={handleChange} required>
                                    <option value=''>Select CPU</option>
                                    {CPU_OPTIONS.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.value}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className='option-block'>
                                <label htmlFor='gpu'>GPU</label>
                                <select id='gpu' name='gpu' value={pcForm.gpu} onChange={handleChange} required>
                                    <option value=''>Select GPU</option>
                                    {GPU_OPTIONS.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.value}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className='option-block'>
                                <label htmlFor='pc_case'>Case Style</label>
                                <select id='pc_case' name='pc_case' value={pcForm.pc_case} onChange={handleChange}>
                                    <option value=''>Select Case Style</option>
                                    {CASE_OPTIONS.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.value}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className='name-and-action'>
                            <label htmlFor='name'>Build Name</label>
                            <input
                                id='name'
                                type='text'
                                name='name'
                                value={pcForm.name}
                                onChange={handleChange}
                                placeholder='Enter a name'
                                required
                            />
                        </div>
                    </section>

                    <section className='radio-row'>
                        <fieldset>
                            <legend>RAM</legend>
                            <div className='radio-group'>
                                {RAM_OPTIONS.map((option) => (
                                    <label key={option.value} className='radio-option'>
                                        <input
                                            type='radio'
                                            name='ram'
                                            value={option.value}
                                            checked={pcForm.ram === option.value}
                                            onChange={handleChange}
                                        />
                                        {option.value}
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        <fieldset>
                            <legend>Storage</legend>
                            <div className='radio-group'>
                                {STORAGE_OPTIONS.map((option) => (
                                    <label key={option.value} className='radio-option'>
                                        <input
                                            type='radio'
                                            name='storage'
                                            value={option.value}
                                            checked={pcForm.storage === option.value}
                                            onChange={handleChange}
                                        />
                                        {option.value}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    </section>

                    <section className='live-preview'>
                        <p className='live-price'>Live Price: {formatPrice(totalPrice)}</p>
                        <div className='preview-grid'>
                            <article className='preview-card'>
                                <h4>CPU</h4>
                                <img src={getOptionImage('CPU', pcForm.cpu)} alt='Selected CPU' />
                                <p>{pcForm.cpu || 'No CPU selected'}</p>
                            </article>
                            <article className='preview-card'>
                                <h4>GPU</h4>
                                <img src={getOptionImage('GPU', pcForm.gpu)} alt='Selected GPU' />
                                <p>{pcForm.gpu || 'No GPU selected'}</p>
                            </article>
                            <article className='preview-card'>
                                <h4>RAM</h4>
                                <img src={getOptionImage('RAM', pcForm.ram)} alt='Selected RAM' />
                                <p>{pcForm.ram || 'No RAM selected'}</p>
                            </article>
                            <article className='preview-card'>
                                <h4>Storage</h4>
                                <img src={getOptionImage('Storage', pcForm.storage)} alt='Selected storage' />
                                <p>{pcForm.storage || 'No storage selected'}</p>
                            </article>
                            <article className='preview-card'>
                                <h4>Case</h4>
                                <img src={getOptionImage('Case', pcForm.pc_case)} alt='Selected case' />
                                <p>{pcForm.pc_case || 'No case selected'}</p>
                            </article>
                        </div>
                    </section>
                </form>
            </main>
        </div>
    )
}

export default EditPC