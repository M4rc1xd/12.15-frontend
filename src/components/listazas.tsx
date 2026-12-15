import type {Drink} from './drinks.ts'
interface listazasProps {
    drinks: Drink[];
    raktarFrissites: (id: number, ujRaktar: number) => Promise<void>;
}

export default function Listazas(props:  listazasProps) {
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
                <button className="btn btn-success" onClick= {() => void props.raktarFrissites(drink.id, drink.raktaron + 100)}>+100</button>
                <button className="btn btn-danger" onClick= {() => void props.raktarFrissites(drink.id, drink.raktaron - 100)}>-100</button>
                <button className="btn btn-warning" onClick= {() => void props.raktarFrissites(drink.id, 0)}>Nullaz</button>
                </div>
            </div>
        ))}
        </>
    )
}