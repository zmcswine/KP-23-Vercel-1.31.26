const merch = [
  { id: "tshirt-placeholder", name: "KP Tee (Placeholder)", price: 25.0 },
  { id: "hat-placeholder", name: "KP Hat (Placeholder)", price: 20.0 },
];

export default function MerchPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="kicker">MERCH</div>
        <h1 className="h2" style={{ marginTop: 6 }}>Store</h1>
        <p className="p">Merch products are placeholders for now. Add real products later easily.</p>

        <div style={{ marginTop: 14, display: "grid", gap: 14 }}>
          {merch.map((m) => (
            <div className="card" key={m.id}>
              <div className="kicker">ITEM</div>
              <h2 className="h2">{m.name}</h2>
              <p className="p"><strong>${m.price.toFixed(2)}</strong></p>
              <div className="ctas" style={{ marginTop: 14 }}>
                <a className="btn btnPrimary" href={`/api/checkout?productId=${m.id}`}>Buy (Placeholder)</a>
              </div>
              <p className="small" style={{ marginTop: 10 }}>
                Add items by editing <code>app/merch/page.tsx</code>.
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
