import { menuItems } from "./data/db"
import MenuItem from "./components/MenuItem"
import TipPercentageForm from "./components/TipPercentageForm"
import OrderContents from "./components/OrderContents"
import OrderTotals from "./components/OrderTotals"
import { orderReducer, initialState } from "./reducers/order-reducer"
import { useReducer } from "react"

function App() {

  const [state, dispatch] = useReducer( orderReducer, initialState)
  
  return (
    <>
      <header className="bg-teal-400 py-5">
        <h1 className="text-center text-4xl font-black">Calculadora de Propinas</h1>
      </header>

      <main className="max-w-7xl mx-auto py-20 grid md:grid-cols-2 ">
        
        <div className="p-5">
          <h2 className="text-4xl font-black">Menú</h2>

          <div className="space-y-3 mt-10">
            {
              menuItems.map(item => (
                <MenuItem
                  key={item.id}
                  item={item}
                  dispatch={dispatch}
                >  
                </MenuItem>
              ))
            }
          </div>
        </div>
        
        <div className="border border-dashed border-slate-300 p-5 rounded-lg space-y-10">
          {
            state.order.length > 0 ? (
              <>
                <OrderContents            
                  order={state.order}
                  dispatch={dispatch}
                ></OrderContents>

                <TipPercentageForm
                  dispatch={dispatch}
                  tip={state.tip}
                ></TipPercentageForm>
                
                <OrderTotals
                  order={state.order}
                  tip={state.tip}
                  dispatch={dispatch}>
                </OrderTotals>
              </>
            ) : (
              <p className="text-center">La orden esta vacía</p>
            )
          }


        </div>
        
      </main>
    </>
  )
}

export default App
