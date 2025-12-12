const Navbar = () => {
  return (
    <header className="w-full flex items-center justify-between px-8 py-4 bg-background/80 backdrop-blur border-b border-white/5">
      
      {/* Logo */}
      <div className="text-xl font-semibold tracking-wide">
        <span className="text-accent">Hexa</span>Bite
      </div>

      {/* Links */}
      <nav className="hidden md:flex gap-6 text-sm text-textSecondary">
        <button className="hover:text-accent transition-colors">Inicio</button>
        <button className="hover:text-accent transition-colors">Menú</button>
        <button className="hover:text-accent transition-colors">Ofertas</button>
        <button className="hover:text-accent transition-colors">Contacto</button>
      </nav>

      {/* Carrito */}
      <button className="px-4 py-2 rounded-full bg-accent text-black text-sm font-medium hover:brightness-110 transition-all">
        Carrito
      </button>

    </header>
  );
};

export default Navbar;
