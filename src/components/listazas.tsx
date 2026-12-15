import { useEffect } from 'react';
import type {Drink} from './drinks.ts'
interface listazasProps {
    drinks: Drink[];
}

export default function Listazas(props:  listazasProps) {
    const api = "http://localhost:3000/drinks"

    return (
        <>
        
        {props.drinks.map((drink) => (
            <div key={drink.id} className="card" style={{ width: '18rem', margin: '1rem' }}>
                <div className="card-body">
                <h2 className="card-title">{drink.nev}</h2>
                <p className="card-text">Brand: {drink.marka}</p>
                <p className="card-text" style = {{color: drink.buborekos ? 'green' : 'red'}}>Buborekos: {drink.buborekos ? 'Igen' : 'Nem'}</p>
                <p className="card-text">Méret: {drink.meret}</p>
                <p className={drink.raktaron > 500 ? 'text-success card-text' : 'text-danger card-text'}>
                    Raktáron: {drink.raktaron}
                </p>
                </div>
            </div>
        ))}
        </>
    )
}