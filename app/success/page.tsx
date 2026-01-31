export default function SuccessPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="card">
          <div className="kicker">SUCCESS</div>
          <h1 className="h2" style={{ marginTop: 6 }}>Thanks for supporting KP!</h1>
          <p className="p">
            Payments are currently in placeholder mode. When Stripe is enabled, this page can deliver your download link automatically.
          </p>
          <div className="ctas" style={{ marginTop: 14 }}>
            <a className="btn btnPrimary" href="/singles">Back to Singles</a>
            <a className="btn" href="/">Home</a>
          </div>
        </div>
      </div>
    </main>
  );
}
