import { useState, useEffect } from 'react'
import type { Drink } from './components/drinks.ts'
import './App.css'
import Listazas from './components/listazas.tsx'
import "bootstrap/dist/css/bootstrap.min.css"

function App() {
  const [drinks, setDrinks] = useState<Drink[]>([])

  const API = "http://localhost:3000/drinks"

  useEffect(() => {
    const adatLekeres = async () => {
      try{
      const response = await fetch(API)
      if (!response.ok) {
        throw new Error("hiba vvan")
      }
      const data: Drink[] = await response.json()
      setDrinks(data)
      }
      catch (error) {
        console.log(error)
      }

    }
    adatLekeres()
  }, [])

  const raktarFrissites = async (id: number, ujRaktar: number) => {
    try {
      const response = await fetch(`${API}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id, raktaron: ujRaktar })
      })
      if (!response.ok) {
        throw new Error("Hiba")
      }
      setDrinks(prevDrinks =>
        prevDrinks.map(drink =>
          drink.id === id ? { ...drink, raktaron: ujRaktar } : drink
        )
      )
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      <Listazas drinks={drinks} raktarFrissites={raktarFrissites} />
      </div>
    </>
  )
}

export default App
