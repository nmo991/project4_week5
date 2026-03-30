const API_BASE = '/pcs'

const handleResponse = async (response) => {
	if (!response.ok) {
		let errorMessage = 'Request failed'

		try {
			const errorData = await response.json()
			errorMessage = errorData.error || errorMessage
		} catch {
			// Keep a safe fallback when no JSON error body is returned.
			errorMessage = response.statusText || errorMessage
		}

		throw new Error(errorMessage)
	}

	if (response.status === 204) return null

	const contentType = response.headers.get('content-type') || ''
	if (!contentType.includes('application/json')) return null

	return response.json()
}

export const getAllPCs = async () => {
	const response = await fetch(API_BASE)
	return handleResponse(response)
}

export const getPCById = async (id) => {
	const response = await fetch(`${API_BASE}/${id}`)
	return handleResponse(response)
}

export const createPC = async (pcPayload) => {
	const response = await fetch(API_BASE, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(pcPayload)
	})

	return handleResponse(response)
}

export const updatePC = async (id, pcPayload) => {
	const response = await fetch(`${API_BASE}/${id}`, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(pcPayload)
	})

	return handleResponse(response)
}

export const deletePC = async (id) => {
	const response = await fetch(`${API_BASE}/${id}`, {
		method: 'DELETE'
	})

	return handleResponse(response)
}
