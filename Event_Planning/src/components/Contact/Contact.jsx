import { FiArrowUpRight } from "react-icons/fi";

const Contact = () => {
    return (
        <main className="content-page">
            <header className="page-heading">
                <span className="eyebrow">Let’s connect</span>
                <h1>Tell us what you’re dreaming of.</h1>
                <p>We’re here to help you find a home that feels like it was waiting for you.</p>
            </header>
            <div className="contact-page-grid">
                <img src="/design/image_2.webp" alt="Private dock and clear water beside a coastal villa" />
                <div className="contact-details">
                    <h2>We’d love to hear from you.</h2>
                    <p>For villa enquiries and hosting partnerships, get in touch with our team.</p>
                    <p><strong>Email</strong><br /><a href="mailto:zk@gmail.com">zk@gmail.com</a></p>
                    <p><strong>Phone</strong><br /><a href="tel:+0011234999">+001 1234 999</a></p>
                    <a className="text-link" href="mailto:zk@gmail.com">Write to our team <FiArrowUpRight aria-hidden="true" /></a>
                </div>
            </div>
        </main>
    );
};

export default Contact;