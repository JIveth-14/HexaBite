const Hero = () => {
  return (
    <section className="px-8 py-20 md:py-28 grid md:grid-cols-2 gap-16 items-center">

      {/* TEXTOS */}
      <div className="space-y-6">
        
        <p className="text-sm uppercase tracking-[0.25em] text-accent opacity-80">
          Pedidos gourmet online
        </p>

        <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
          La experiencia{" "}
          <span className="text-accent">premium</span>{" "}
          en cada bocado.
        </h1>

        <p className="text-textSecondary max-w-md text-base opacity-90">
          Descubre productos artesanales elaborados con dedicación.
          Sabores únicos con una presentación impecable.
        </p>

        <div className="flex gap-4 pt-4">
          <button className="px-7 py-3 rounded-full bg-accent text-black text-sm font-semibold hover:brightness-110 transition-all shadow-md hover:shadow-accent/40">
            Ordenar ahora
          </button>

          <button className="px-7 py-3 rounded-full border border-white/15 text-sm text-textSecondary hover:border-accent hover:text-accent transition-all">
            Ver menú completo
          </button>
        </div>
      </div>

      {/* IMAGEN */}
      <div className="flex justify-center relative">

        {/* Degradado decorativo */}
        <div className="absolute inset-0 rounded-[3rem] blur-3xl opacity-30 bg-accent/20"></div>

        {/* Contenedor principal */}
        <div className="relative rounded-[3rem] bg-surface shadow-[0_0_80px_rgba(0,0,0,0.6)] p-6 md:p-10">
          <img
            src="https://images.unsplash.com/photo-1608198093002-ad4e005484f9?w=800&q=80"
            alt="Producto destacado"
            className="rounded-3xl w-80 h-80 md:w-[420px] md:h-[420px] object-cover shadow-2xl"
          />
        </div>
      </div>

    </section>
  );
};

export default Hero;
