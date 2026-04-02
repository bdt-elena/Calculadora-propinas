import type { OrderItem } from "../types"
import type { OrderActions } from "../reducers/order-reducer"

type OrderContentProps = {
    order: OrderItem[],
    dispatch: React.ActionDispatch<[action: OrderActions]>
}
export default function OrderContents({order, dispatch} : OrderContentProps){

    return(
        <div>
            <h2 className="font-black text-4xl">Consumo</h2>

            <div className="space-y-3 mt-5">
                {
                    order.map(item => (
                        <div key={item.id} className="flex justify-between border-t border-gray-200 py-5 last-of-type:border-b items-center">
                            
                            <div>
                                <p className="text-lg">
                                    {item.name} - ${item.price}
                                </p>
                                <p className="font-black">
                                    Cantidad: {item.quantity} - ${item.price * item.quantity}
                                </p>
                            </div>
                            <button className="bg-red-600 h-8 rounded-full w-8 text-white font-black"
                                onClick={() => dispatch({ type: 'remove-item', payload: {id: item.id}})}>
                                X
                            </button>
                        </div>
                    ))
                        
                }
            </div>
        </div>
    )
}