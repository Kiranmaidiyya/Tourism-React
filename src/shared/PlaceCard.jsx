import React from 'react'
import { Link } from 'react-router-dom'

export default function PlaceCard({ place }) {
  return (
    <div className="card">
      <img className="place-img" src={place.image} alt={place.name} />
      <h3 style={{ marginTop: 8, marginBottom: 4 }}>{place.name}</h3>
      <div style={{ color: '#6b7280', fontSize: 14 }}>{place.location}</div>
      <p style={{ marginTop: 8 }}>{place.summary}</p>
      <div style={{ marginTop: 8 }}>
        <Link to={`/places/${place.id}`} className="link">View details →</Link>
      </div>
    </div>
  )
}
