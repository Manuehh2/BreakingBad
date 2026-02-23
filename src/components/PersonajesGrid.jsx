import React from 'react'
import Spinner from './Spinner'
import PersonajeItem from './PersonajesItem'

const PersonajesGrid = ({ items, isLoading }) => {
    return isLoading ? (
        <Spinner />
    ) : (
        <section className="cards">
            {items.map(item => (
                <PersonajeItem key={item.key} item={item} />
            ))}
        </section>
    )
}

export default PersonajesGrid