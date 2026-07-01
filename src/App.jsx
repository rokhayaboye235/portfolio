import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="accueil" className="min-h-screen pt-24 px-6 flex items-center justify-center">
          <h1 className="text-4xl font-bold">Accueil</h1>
        </section>

        <section id="apropos" className="min-h-screen pt-24 px-6 flex items-center justify-center border-t border-white/10">
          <h1 className="text-4xl font-bold">À propos</h1>
        </section>

        <section id="partenaire" className="min-h-screen pt-24 px-6 flex items-center justify-center border-t border-white/10">
          <h1 className="text-4xl font-bold">Partenaire</h1>
        </section>

        <section id="temoignage" className="min-h-screen pt-24 px-6 flex items-center justify-center border-t border-white/10">
          <h1 className="text-4xl font-bold">Témoignage</h1>
        </section>

        <section id="contact" className="min-h-screen pt-24 px-6 flex items-center justify-center border-t border-white/10">
          <h1 className="text-4xl font-bold">Contact</h1>
        </section>
      </main>
    </>
  )
}

export default App
