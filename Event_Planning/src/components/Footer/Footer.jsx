import Link from "next/link";
import { FiArrowUpRight, FiMail } from "react-icons/fi";

const pageLinks = [
    ["Home", "/"],
    ["Villas", "/villas"],
    ["Regions", "/regions"],
    ["About us", "/aboutus"],
    ["Contact", "/contact"],
    ["Terms", "/termsandconditions"],
];

export default function Footer() {
    return (
        <footer className="site-footer">
            <section aria-labelledby="footer-invitation-title" className="footer-invitation">
                <div className="footer-invitation-copy">
                    <span className="eyebrow">YOUR NEXT CHAPTER, SOMEWHERE BEAUTIFUL</span>
                    <h2 id="footer-invitation-title">A little less ordinary starts here.</h2>
                </div>
                <Link className="footer-cta" href="/contact">
                    Plan your stay <FiArrowUpRight aria-hidden="true" />
                </Link>
            </section>
            <div className="footer-main">
                <div className="footer-brand">
                    <Link className="brand-mark footer-mark" href="/">
                        <span>LR</span>
                        <span className="brand-name">LUXURY RENTAL</span>
                    </Link>
                    <p>Exceptional private homes for a more unhurried kind of travel.</p>
                    <span className="footer-brand-note">Thoughtfully curated across Greece and Italy</span>
                </div>
                <div className="footer-links">
                    <span className="eyebrow">EXPLORE</span>
                    {pageLinks.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
                </div>
                <div className="footer-contact">
                    <span className="eyebrow">LET’S TALK</span>
                    <p>Tell us what a perfect stay looks like for you.</p>
                    <a className="footer-email" href="mailto:zk@gmail.com">
                        <FiMail aria-hidden="true" /> zk@gmail.com
                    </a>
                    <Link className="text-link" href="/contact">Start a conversation <FiArrowUpRight aria-hidden="true" /></Link>
                </div>
            </div>
            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Luxury Rental</span>
                <span>Made for unhurried stays</span>
            </div>
        </footer>
    );
}
