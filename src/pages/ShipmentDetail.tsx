import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../lib/api'
import TrackingTimeline from '../components/TrackingTimeline'

type Event = { id: string; label: string; description: string; icon: string; location: string; createdAt: string }
type Shipment = { id: string; trackingCode: string; title: string; status: string; events: Event[] }

export default function ShipmentDetail(){
  const { id } = useParams()
  const [data, setData] = useState<Shipment|null>(null)

  useEffect(()=>{
    async function load(){ const res = await api.get(`/track/${id}`); setData(res.data) }
    load()
    const base = import.meta.env.VITE_API_URL?.replace('/api','') || 'http://localhost:4000'
    const es = new EventSource(`${base}/api/track/${id}/stream`, { withCredentials: true } as any)
    es.onmessage = (e) => {
      const msg = JSON.parse(e.data)
      if (msg.type === 'event') setData(prev => prev ? { ...prev, events: [msg.event, ...prev.events] } : prev)
    }
    return () => es.close()
  }, [id])

  if (!data) return <div className="p-6">Loading…</div>

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-2">{data.title} <span className="text-sm text-gray-500">({data.trackingCode})</span></h1>
      <TrackingTimeline events={data.events} />
    </div>
  )
}
