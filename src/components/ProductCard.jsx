const ProductCard = ({ name, description, price, image }) => {
  return (
    <article className="
      bg-surface
      rounded-3xl
      p-6
      flex flex-col
      items-center
      text-center
      border border-white/5
      hover:border-accent/60
      transition-all
      shadow-lg
      group
    ">

      {/* Imagen */}
      <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden shadow-xl mb-4">
        <img
          src={image}
          alt={name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform"
        />
      </div>

      {/* Nombre */}
      <h3 className="text-lg font-semibold">{name}</h3>

      {/* Descripción */}
      <p className="text-textSecondary text-sm mt-1 mb-4">
        {description}
      </p>

      {/* Precio + Botón */}
      <div className="flex items-center justify-between w-full">
        <span className="text-accent font-semibold text-lg">
          L {price}
        </span>

        <button className="
          px-4 py-2
          rounded-full
          bg-accent text-black
          text-xs font-semibold
          hover:brightness-110
          transition-all
        ">
          Agregar
        </button>
      </div>

    </article>
  );
};

export default ProductCard;
