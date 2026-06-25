import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import CategoryCard from "../components/CategoryCard";

const Categories = () => {
  const navigate = useNavigate();
  const setCategories = useStore((state) => state.setCategories);
  const user = useStore((state) => state.user);

  const availableCategories = [
    "Action",
    "Comedy",
    "Drama",
    "Music",
    "Sports",
    "Thriller",
    "Fantasy",
    "Romance",
  ];

  const [selectedCategories, setSelectedCategories] = useState([]);

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleContinue = () => {
    if (selectedCategories.length >= 3) {
      setCategories(selectedCategories);
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl font-bold mb-4">Super app</h1>
          <p className="text-green-500 text-sm mb-4">
            Welcome back, {user.name}! 👋
          </p>
          <h2 className="text-4xl font-bold mb-6">
            Choose your entertainment category
          </h2>
          <p className="text-gray-400 text-lg">
            Select at least 3 categories (Selected: {selectedCategories.length}/3+)
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {availableCategories.map((category) => (
            <CategoryCard
              key={category}
              category={category}
              isSelected={selectedCategories.includes(category)}
              onClick={() => toggleCategory(category)}
            />
          ))}
        </div>

        {/* Error Message */}
        {selectedCategories.length < 3 && (
          <p className="text-red-500 text-lg mb-8 flex items-center gap-2">
            <span>⚠️</span> Select at least 3 categories to continue
          </p>
        )}

        {/* Selected Categories Display */}
        <div className="mb-12">
          <p className="text-gray-400 text-sm mb-3">Selected:</p>
          <div className="flex flex-wrap gap-3">
            {selectedCategories.length > 0 ? (
              selectedCategories.map((cat) => (
                <span
                  key={cat}
                  className="bg-green-500 text-black px-4 py-2 rounded-full text-sm font-bold"
                >
                  {cat}
                </span>
              ))
            ) : (
              <span className="text-gray-500">No categories selected yet</span>
            )}
          </div>
        </div>

        {/* Next Page Button - Only Shows When 3+ Categories Selected */}
        {selectedCategories.length >= 3 && (
          <div className="flex justify-end">
            <button
              onClick={handleContinue}
              className="px-12 py-3 bg-green-500 hover:bg-green-600 text-black font-bold text-lg rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-green-500/50"
            >
              Next Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;