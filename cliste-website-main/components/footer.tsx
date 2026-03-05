export function Footer() {
  return (
    <footer className="py-8 sm:py-12 px-4 relative z-10 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white mb-1">Mădălina Ceban</h3>
            <p className="text-white/60 text-sm">Instructor Neurografică & Coaching Estetic</p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com/madalina.ceban55"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              Instagram
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/30 text-xs">
              Neurografica — metodă creată de Pavel Piskarev
            </p>
            <p className="text-white/30 text-xs mt-1">
              © {new Date().getFullYear()} Mădălina Ceban. Toate drepturile rezervate.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
