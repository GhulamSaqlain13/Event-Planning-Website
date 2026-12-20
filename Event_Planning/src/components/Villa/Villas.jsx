import { villas } from '../../villas';
import Link from 'next/link';

const Villas = () => {
    return (
        <main className="content-page">
            <header className="page-heading">
                <span className="eyebrow">The collection · {villas.length} homes</span>
                <h1>Find a place to slow down.</h1>
                <p>Private homes with a true sense of place, chosen for the way they make you feel.</p>
            </header>
            <div className="listing-grid">
                {villas.map((villa) => (
                    <Link href={`/villa/${villa.id}`} className="property-card" key={villa.id}>
                        <img src={villa.image} alt={`${villa.name} in ${villa.location}`} loading="lazy" />
                        <div className="property-card-content">
                            <span className="eyebrow">{villa.location} · {villa.category}</span>
                            <h2>{villa.name}</h2>
                            <p>{villa.guests} guests · {villa.bedrooms} bedrooms · {villa.squareMeter} m²</p>
                            <div className="property-price">From €{villa.dailyRent} <span>/ night</span></div>
                        </div>
                    </Link>
                ))}
            </div>
        </main>
    )
}

export default Villas