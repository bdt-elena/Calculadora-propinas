import { useMemo } from "react"
import type { OrderItem } from "../types"
import type { OrderActions } from "../reducers/order-reducer"

type OrderTotalsProps = {
    order: OrderItem[] 
    tip: number,
    dispatch: React.ActionDispatch<[action: OrderActions]>
}
export default function OrderTotals({order, tip, dispatch} : OrderTotalsProps){

    const subtotalAmount = useMemo(() => order.reduce((total, item) => total + (item.quantity * item.price), 0), [order])
    const tipAmount = useMemo(() => subtotalAmount * tip, [tip, order])
    const totalAmount = useMemo(() => subtotalAmount + tipAmount, [tip, order])

    return(
        <>
            <div className="space-y-3">
                <h2 className="font-black text-2xl">Totales y Propinas</h2>
                <p>Subtotal a pagar: {''} <span className="font-bold">${subtotalAmount}</span></p>

                <p>Propina: {''} <span className="font-bold">${tipAmount}</span></p>

                <p>Total a pagar: {''} <span className="font-bold">${totalAmount}</span></p>

            </div>

            <button className="disabled:opacity-10 w-full bg-black p-3 font-bold mt-10 uppercase text-white"
                disabled={totalAmount === 0}
                onClick={() => dispatch({ type: 'place-order'})}>
                Guardar Orden
            </button>
        </>
    )
}