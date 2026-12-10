// Hospital partners shown on the home page, from the MGA hospitals API.
// Response: { status, data: [{ name, location, logo }] }
import { useEffect, useState } from 'react'

export const HOSPITALS_API_URL = 'https://24x7.medicalglobalacademy.com/api/hospitals'

// Cleans one API row. Some logo URLs start with a tab character, so both fields are trimmed;
// a missing or empty logo becomes null (the card then shows the name's first letter).
function normalize(item) {
  const name = typeof item?.name === 'string' ? item.name.trim() : ''
  const logo = typeof item?.logo === 'string' ? item.logo.trim() : ''
  const location = typeof item?.location === 'string' ? item.location.trim() : ''
  return { name, location, logo: logo || null }
}

// One request per page load. A failed request is dropped from the cache, so the next visit
// to the home page tries again.
let cached = null

export function loadHospitals() {
  if (!cached) {
    cached = fetch(HOSPITALS_API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json()
      })
      .then((json) => {
        const list = Array.isArray(json?.data) ? json.data : []
        // Rows without a name can't be shown
        return list.map(normalize).filter((h) => h.name)
      })
      .catch((err) => {
        cached = null
        throw err
      })
  }
  return cached
}

// { status: 'loading' | 'ready' | 'error', hospitals }
export function useHospitals() {
  const [state, setState] = useState({ status: 'loading', hospitals: [] })

  useEffect(() => {
    let active = true
    loadHospitals()
      .then((hospitals) => {
        if (active) setState({ status: 'ready', hospitals })
      })
      .catch((error) => {
        if (!active) return
        console.error('Could not load hospital partners:', error)
        setState({ status: 'error', hospitals: [] })
      })
    return () => {
      active = false
    }
  }, [])

  return state
}
