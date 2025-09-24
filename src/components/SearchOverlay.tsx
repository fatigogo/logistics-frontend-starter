import { useEffect, useRef } from 'react'

type Props = { open: boolean; onClose: ()=>void }
export default function SearchOverlay({ open, onClose }: Props){
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(()=>{ if(open) inputRef.current?.focus() },[open])
  if(!open) return null
  return (
    <div className="fixed inset-0 bg-black/70 flex items-start justify-center pt-20 z-[60]" onClick={(e)=>{ if(e.target===e.currentTarget) onClose() }}>
      <div className="bg-white rounded-lg p-6 w-11/12 md:w-1/2 relative">
        <button className="absolute top-2 right-3 text-2xl" onClick={onClose}>×</button>
        <h2 className="text-xl font-semibold mb-4 text-center">Search Shipments</h2>
        <div className="flex">
          <input ref={inputRef} type="text" placeholder="Enter Tracking ID or item..." className="flex-1 border border-gray-300 p-2 rounded-l-lg focus:outline-none" />
          <button className="bg-blue-600 text-white px-4 rounded-r-lg">Search</button>
        </div>
      </div>
    </div>
  )
}
