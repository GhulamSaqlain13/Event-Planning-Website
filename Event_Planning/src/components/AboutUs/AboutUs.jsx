const AboutUs = () => {
    return (
        <main className="content-page">
            <header className="page-heading">
                <span className="eyebrow">A note from us</span>
                <h1>Good places make room for good living.</h1>
                <p>We believe a memorable stay begins with a home that feels connected to its place.</p>
            </header>
            <div className="about-page-grid">
                <img src="/design/image_3.webp" alt="Guests enjoying a relaxed afternoon on a Greek island terrace" />
                <div className="page-copy">
                    <h2>Quietly exceptional, always personal.</h2>
                    <p>
                        We seek out homes with a sense of place: considered architecture,
                        generous views, and the kind of comfort that lets you settle in.
                    </p>
                    <p>
                        From the first conversation to the day you leave, our team helps
                        make every detail feel easy. Our collection brings together
                        characterful villas across Greece and Italy, each chosen for the
                        experience it makes possible.
                    </p>
                </div>
            </div>
        </main>
    )
}

export default AboutUs;