import { useEffect } from 'react'

type Props = { open: boolean; onClose: ()=>void }
export default function CartDrawer({ open, onClose }: Props){
  useEffect(()=>{
    function onEsc(e: KeyboardEvent){ if(e.key==='Escape') onClose() }
    document.addEventListener('keydown', onEsc)
    return ()=>document.removeEventListener('keydown', onEsc)
  },[onClose])
  return (
    <div className={`fixed inset-0 z-[60] ${open?'':'pointer-events-none'}`}>
      <div className={`absolute inset-0 bg-black/50 transition-opacity ${open?'opacity-100':'opacity-0'}`} onClick={onClose}/>
      <aside className={`absolute right-0 top-0 h-full w-80 bg-white shadow-xl p-6 transition-transform ${open?'translate-x-0':'translate-x-full'}`}>
        <button className="absolute top-2 right-3 text-2xl" onClick={onClose}>×</button>
        <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
        <ul className="space-y-3">
          <li className="flex justify-between border-b pb-2"><span>Express Delivery</span><span className="text-blue-600 font-semibold">$120</span></li>
          <li className="flex justify-between border-b pb-2"><span>Overnight Freight</span><span className="text-blue-600 font-semibold">$200</span></li>
        </ul>
        <div className="mt-4 flex justify-between font-bold"><span>Total:</span><span>$320</span></div>
        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg">Checkout</button>
      </aside>
    </div>
  )
}
