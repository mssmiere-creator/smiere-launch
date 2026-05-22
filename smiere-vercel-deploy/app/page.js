export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f2eb] text-[#1d1d1b] overflow-x-hidden">
      <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-20 py-24 bg-gradient-to-b from-[#f8f3ed] to-[#efe6db]">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_rgba(201,166,107,0.25),transparent_40%)]"></div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto relative z-10">
          <div>
            <div className="mb-6 tracking-[0.3em] text-sm uppercase text-[#9c7a43] font-light">
              SMIERÉ — Clinical Luxury
            </div>

            <h1 className="text-5xl lg:text-7xl leading-[1.05] font-serif text-[#171717] mb-8">
              Clinical Luxury
              <br />
              Skincare
              <br />
              Thoughtfully
              <br />
              Developed For
              <br />
              Reactive Skin.
            </h1>

            <p className="text-lg leading-9 text-[#4d4b47] max-w-xl mb-10 font-light">
              A confidential early-stage skincare initiative exploring clinically sensitive skincare through practitioner insights, formulation restraint, and real-world skin tolerance understanding.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <button className="px-10 py-4 bg-[#b58b52] text-white rounded-full tracking-[0.15em] uppercase text-sm hover:opacity-90 transition-all shadow-lg">
                Request Private Early Access
              </button>

              <div className="text-sm tracking-[0.2em] uppercase text-[#7f7a72] pt-4">
                Limited participation access currently open
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[40px] overflow-hidden shadow-2xl border border-[#eadfce]">
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1400&auto=format&fit=crop"
                alt="Luxury architectural atmosphere"
                className="w-full h-[760px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-20 py-32 bg-[#fbf8f3]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop"
              alt="Luxury minimal interior"
              className="rounded-[36px] shadow-2xl h-[700px] object-cover"
            />
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-[#a27f4d] mb-6">
              Brand Philosophy
            </div>

            <h2 className="text-5xl lg:text-6xl leading-tight font-serif mb-10 text-[#171717]">
              A More Refined
              <br />
              Approach To
              <br />
              Sensitive Skin.
            </h2>

            <p className="text-lg leading-9 text-[#4e4a44] font-light mb-8">
              Most luxury skincare is designed for visible intensity and sensory stimulation. Yet many individuals continue to struggle with irritation, barrier fragility, and formulation intolerance.
            </p>

            <p className="text-lg leading-9 text-[#4e4a44] font-light">
              SMIERÉ is being developed around a more restrained philosophy where clinical discipline, emotional comfort, skin tolerance, and luxury skincare experience coexist thoughtfully.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 lg:px-20 py-28 bg-[#f4ede4]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="text-xs uppercase tracking-[0.3em] text-[#9c7a43] mb-6">
              Focus Areas
            </div>
            <h2 className="text-5xl lg:text-6xl font-serif text-[#171717] leading-tight">
              Clinical Elegance
              <br />
              With Restraint.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              'Reactive & tolerance-sensitive skin',
              'Peri-orbital skin concerns',
              'Barrier-conscious formulation philosophy',
              'Practitioner-informed insight development',
              'Clinical elegance with formulation restraint',
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#faf7f2] rounded-[30px] p-8 min-h-[240px] border border-[#e6dac9] shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full border border-[#c8a46c] mb-8"></div>
                <p className="text-lg leading-8 text-[#3d3a36] font-light">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 lg:px-20 py-32 bg-[#fbf7f1] overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-[#9c7a43] mb-6">
              Private Early Access Initiative
            </div>

            <h2 className="text-5xl lg:text-6xl leading-tight font-serif text-[#171717] mb-10">
              Invitation-Only
              <br />
              Early Access.
            </h2>

            <p className="text-lg leading-9 text-[#4d4b47] font-light mb-8">
              SMIERÉ is currently building a limited early-access community for individuals interested in clinically sensitive luxury skincare.
            </p>
          </div>

          <div className="bg-[#faf5ee] border border-[#e8dccb] rounded-[40px] p-10 shadow-2xl">
            <h3 className="text-3xl font-serif mb-8 text-[#171717]">
              Join The Private Access List
            </h3>

            <form className="space-y-6">
              <input type="text" placeholder="First Name" className="w-full px-6 py-5 rounded-2xl border border-[#ded1bf]" />
              <input type="email" placeholder="Email Address" className="w-full px-6 py-5 rounded-2xl border border-[#ded1bf]" />
              <textarea placeholder="Optional Skin Concern" rows="4" className="w-full px-6 py-5 rounded-2xl border border-[#ded1bf]"></textarea>

              <button
                type="submit"
                className="w-full py-5 rounded-full bg-[#b58b52] text-white uppercase tracking-[0.18em] text-sm"
              >
                Join The Private Access List
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="px-6 lg:px-20 py-14 bg-[#171717] text-[#f6f0e7]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-3xl font-serif tracking-[0.2em] mb-2">
              SMIERÉ
            </div>
            <div className="text-sm tracking-[0.25em] uppercase text-[#b8aa98]">
              Clinical Luxury
            </div>
          </div>

          <div className="flex gap-10 text-sm uppercase tracking-[0.18em] text-[#d3c7b8]">
            <a href="https://linkedin.com/in/sandeep-yadav-171843340" target="_blank">LinkedIn</a>
            <a href="https://instagram.com/Smiere_ind" target="_blank">Instagram</a>
            <a href="tel:+918828254137">+91 88282 54137</a>
          </div>
        </div>

        <div className="text-center mt-8 text-[#b8aa98] text-sm">
          mssmiere@gmail.com
        </div>
      </footer>
    </div>
  )
}
