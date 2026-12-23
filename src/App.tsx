import './App.css'

function App() {
  return (
    <main className="page">
      <article className="slot-card">
        <h2 className="slot-card__time">Tuesday, 4:00 pm</h2>
        <p className="slot-card__detail">45 minutes with Maya Okafor</p>
        <p className="slot-card__price">$45</p>
        <button type="button" className="slot-card__action">
          Book this slot
        </button>
      </article>
    </main>
  )
}

export default App