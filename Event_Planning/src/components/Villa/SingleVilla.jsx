import { FiStar } from "react-icons/fi";
import { villas } from "../../villas";
const SingleVilla = ({ id }) => {
    const numericId = Number(id);
    const filteredVilla = villas.filter((villa) => villa.id === numericId)[0];
    return (
        <main className="content-page">
            <header className="page-heading">
                <span className="eyebrow">{filteredVilla.location} · {filteredVilla.category}</span>
                <h1>{filteredVilla.name}</h1>
                <p>Space to settle in, and a view worth staying for.</p>
            </header>
            <img className="property-hero-image" src={filteredVilla.image} alt={`${filteredVilla.name}, a private villa in ${filteredVilla.location}`} />
            <div className="property-facts">
                <span>{filteredVilla.guests} guests</span>
                <span>{filteredVilla.bedrooms} bedrooms</span>
                <span>{filteredVilla.bathrooms} bathrooms</span>
                <span>{filteredVilla.squareMeter} m²</span>
                <span className="property-rating"><FiStar aria-hidden="true" fill="currentColor" /> {filteredVilla.rating} guest rating</span>
                <strong>From €{filteredVilla.dailyRent} / night</strong>
            </div>
            <section className="page-copy">
                <h2>A home made for an unhurried stay.</h2>
                <p>
                    Make yourself at home in {filteredVilla.name}. Thoughtful spaces,
                    generous room to gather, and the character of {filteredVilla.location}
                    make this a special place to pause.
                </p>
            </section>
        </main>
    );
};

export default SingleVilla;