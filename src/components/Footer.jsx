const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'

export default function Footer() {
  return (
    <footer className="bg-warm-900 border-t border-warm-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-4 rounded-[2px] bg-gradient-to-br from-gold-400 to-gold-600" />
            <span className="font-display text-base font-semibold text-warm-200 tracking-wide">
              Tappable Cards
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8 text-warm-500 text-sm">
            <a href="#products" className="hover:text-gold-400 transition-colors">Products</a>
            <a href="#how-it-works" className="hover:text-gold-400 transition-colors">How It Works</a>
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 transition-colors">Shop</a>
          </div>

          {/* Copyright */}
          <p className="text-warm-600 text-xs">
            &copy; {new Date().getFullYear()} Tappable Cards
          </p>
        </div>
      </div>
    </footer>
  )
}
