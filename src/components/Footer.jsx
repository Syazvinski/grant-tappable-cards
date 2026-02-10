const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'

export default function Footer() {
  return (
    <footer className="bg-warm-900 border-t border-warm-800/50">
      <div className="max-w-5xl mx-auto px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-3 rounded-[2px] bg-gradient-to-br from-gold-400 to-gold-600" />
          <span className="font-display text-sm font-semibold text-warm-400">Tappable Cards</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-warm-600 text-xs">
          <a href="#cards" className="hover:text-warm-300 transition-colors">Cards</a>
          <a href="#how" className="hover:text-warm-300 transition-colors">How It Works</a>
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-warm-300 transition-colors">Shop</a>
        </div>

        <p className="text-warm-700 text-[11px]">
          &copy; {new Date().getFullYear()} Tappable Cards
        </p>
      </div>
    </footer>
  )
}
