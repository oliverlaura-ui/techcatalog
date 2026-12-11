import { useEffect, useState } from 'react'
import type { Equipment } from '../interfaces/models'
import { getApiError } from '../services/api'
import { getEquipment } from '../services/equipmentService'

export function useEquipmentList() {
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const reload = async () => {
    setLoading(true)
    setError('')
    try {
      setEquipment(await getEquipment())
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    getEquipment()
      .then((data) => {
        if (active) setEquipment(data)
      })
      .catch((requestError) => {
        if (active) setError(getApiError(requestError))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { equipment, loading, error, reload }
}
