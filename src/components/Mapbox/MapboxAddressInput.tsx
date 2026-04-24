import React, { useState, useEffect, useRef, useCallback } from 'react'
import { toast } from 'sonner'

interface MapboxAddressInputProps {
  onSelect?: (data: { zip_code: string; lat: string; lng: string }) => void
  placeholder?: string
  className?: string
  zip?: string | any
  setZip?: (zip: string | any) => void
  onEnterKey?: () => void
}

interface MapboxFeature {
  id: string
  lat: string
  lng: string
  text?: string
}

const MapboxAddressInput: React.FC<MapboxAddressInputProps> = ({
  onSelect,
  placeholder = 'Enter ZIP code...',
  className,
  zip: externalZip,
  setZip: externalSetZip,
  onEnterKey,
}) => {
  const [internalZip, setInternalZip] = useState<string | number>('')
  const zip = externalZip ?? internalZip
  const setZip = externalSetZip ?? setInternalZip

  const [suggestions, setSuggestions] = useState<MapboxFeature[]>([])
  const [error, setError] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const controllerRef = useRef<AbortController | null>(null)

  const mapBoxToken = import.meta.env.VITE_MAPBOX_TOKEN
  // console.log(zip, "fdjkhgkljfklhgjgl");
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const fetchSuggestions = useCallback(async () => {
    if (controllerRef.current) controllerRef.current.abort()
    controllerRef.current = new AbortController()

    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${zip}.json?${new URLSearchParams(
          {
            access_token: mapBoxToken,
            types: 'postcode',
            country: 'us',
            limit: '5',
          },
        )}`,
        { signal: controllerRef.current.signal },
      )

      const data = await response.json()

      const newData = data?.features?.map((val: any) => {
        return {
          id: val?.id,
          text: val?.text,
          lat: val?.center[1],
          lng: val?.center[0],
        }
      })

      setSuggestions(newData)
    } catch (err: any) {
      if (err?.name !== 'AbortError') toast.error('Failed to fetch ZIP data.')
    }
  }, [zip])

  useEffect(() => {
    if (zip !== '') {
      fetchSuggestions()
      setShowDropdown(true)
    }
    if (zip === '') {
      setShowDropdown(false)
    }
  }, [zip])

  const handleSelect = (feature: MapboxFeature) => {
    const postalCode = feature.text || ''
    setZip(postalCode)
    setShowDropdown(false)
    onSelect?.({
      zip_code: feature?.text || '',
      lat: feature?.lat || '',
      lng: feature?.lng || '',
    })
  }

  const handleZipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '')
    setZip(value)
    setInternalZip(value)
  }

  return (
    <div ref={containerRef} className='relative w-full z-50'>
      <input
        type='text'
        value={zip}
        onChange={handleZipChange}
        onFocus={() => setShowDropdown(true)}
        placeholder={placeholder}
        className={`border border-gray-300 rounded-lg pl-4 py-2 outline-none w-full ${
          className || ''
        }`}
      />

      {error && <div className='text-red-500 text-sm mt-1'>{error}</div>}

      {showDropdown && zip?.length > 0 && (
        <ul className='absolute top-11 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-[200px] overflow-y-auto'>
          {suggestions.map((item) => (
            <li
              key={item.id}
              onMouseDown={() => handleSelect(item)}
              className='px-4 py-2 cursor-pointer hover:bg-blue-50 text-sm'
            >
              {item.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default MapboxAddressInput
