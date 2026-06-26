function CategoryFilter({ category, setCategory }) {
    const categories = [
      "All",
      "Burger",
      "Pizza",
      "Pasta",
      "Snacks",
      "Drinks",
      "Desserts",
      "Noodles",
    ];
  
    return (
      <div className="category-filter">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active-category" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
    );
  }
  
  export default CategoryFilter;