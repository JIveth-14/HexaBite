const CategoryCard = ({ name, icon }) => {
  return (
    <div className="
      bg-surface
      border border-white/5
      hover:border-accent/50
      transition-all
      rounded-3xl
      p-6
      flex flex-col items-center justify-center
      shadow-lg hover:shadow-accent/20
      cursor-pointer
    ">
      <div className="text-5xl mb-3">
        {icon}
      </div>

      <h3 className="text-lg font-semibold">{name}</h3>
    </div>
  );
};

export default CategoryCard;
