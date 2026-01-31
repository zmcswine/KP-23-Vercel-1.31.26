const singles = [
  {
    id: "kp-where-da-party-at",
    title: "Where Da Party At",
    price: 1.29,
    previewSrc: "/previews/where-da-party-at-preview.mp3",
  },
];

export default function SinglesPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="kicker">SINGLES</div>
        <h1 className="h2" style={{ marginTop: 6 }}>Music</h1>
        <p className="p">
          Listen to a 20-second preview, then purchase the full track. Payments are in placeholder mode until Stripe is connected.
        </p>

        <div style={{ marginTop: 14, display: "grid", gap: 14 }}>
          {singles.map((s) => (
            <div className="card" key={s.id}>
              <div className="kicker">SINGLE</div>
              <h2 className="h2">{s.title}</h2>
              <p className="p"><strong>${s.price.toFixed(2)}</strong></p>

              <div style={{ marginTop: 12 }}>
                <audio controls preload="none" style={{ width: "100%" }}>
                  <source src={s.previewSrc} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
                <p className="small" style={{ marginTop: 8 }}>Preview: 20 seconds</p>
              </div>

              <div className="ctas" style={{ marginTop: 14 }}>
                <a className="btn btnPrimary" href={`/api/checkout?productId=${s.id}`}>Buy & Download</a>
                <a className="btn" href="/#contact">Booking</a>
              </div>

              <p className="small" style={{ marginTop: 10 }}>
                Add more singles by editing <code>app/singles/page.tsx</code> and placing previews in <code>public/previews</code>.
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
