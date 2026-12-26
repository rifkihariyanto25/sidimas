'use client'

import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase'
import { toItem } from './konten'

// Loads the content of one or more categories, newest first. `types` is a comma separated string.
export default function useKonten(types) {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')

  const load = useCallback(async () => {
    setStatus('loading')
    const results = await Promise.all(
      types.split(',').map(async (type) => {
        const { data, error } = await supabase
          .from(`konten_${type}`)
          .select('*')
          .order('created_at', { ascending: false })
        if (error) console.error(`konten_${type}:`, error.message)
        return error ? null : data.map((row) => toItem(row, type))
      })
    )
    if (results.includes(null)) return setStatus('error')
    setItems(results.flat().sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
    setStatus('ready')
  }, [types])

  useEffect(() => {
    load()
  }, [load])

  return { items, status, reload: load }
}
