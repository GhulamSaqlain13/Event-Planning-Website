import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { regions } from "../../data/regions";

export default function Regions() {
    return (
        <main className="content-page">
            <header className="page-heading">
                <span className="eyebrow">Find your elsewhere</span>
                <h1>Four corners of a slower world.</h1>
                <p>From alpine hideaways to island homes, find the setting that feels like yours.</p>
            </header>
            <div className="regions-directory-grid">
                {regions.map((region) => (
                    <article className="region-directory-card" key={region.name}>
                        <Link className="region-directory-image" href="/villas" aria-label={`Explore villas in ${region.name}`}>
                            <img src={region.image} alt={`${region.name} landscape`} loading="lazy" />
                            <span className="region-badge">{region.badge}</span>
                        </Link>
                        <div className="region-directory-copy">
                            <h2>{region.name}</h2>
                            <p>{region.description}</p>
                            <Link className="text-link" href="/villas">
                                Explore the collection <FiArrowUpRight aria-hidden="true" />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}
