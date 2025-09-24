import { format } from 'date-fns'

type Event = { id: string; label: string; description: string; icon: string; location: string; createdAt: string }
export default function TrackingTimeline({ events }: { events: Event[] }){
  return (
    <ol className="relative border-s-2 border-blue-100 ms-3">
      {events.map((e, i) => (
        <li key={e.id} className="mb-6 ms-4">
          <span className={`absolute -start-3 flex h-6 w-6 items-center justify-center rounded-full ${i===0?'bg-blue-600 text-white':'bg-gray-200'}`}>🏷️</span>
          <div className="flex items-center gap-2">
            <h4 className="font-semibold">{e.label}</h4>
            <span className="text-xs text-gray-500">{format(new Date(e.createdAt), 'PPp')}</span>
          </div>
          <p className="text-gray-700">{e.description}</p>
          <p className="text-gray-500 text-sm">📍 {e.location}</p>
        </li>
      ))}
    </ol>
  )
}
