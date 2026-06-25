// import React from "react";

// const CategoryCard = ({ category, isSelected, onClick }) => {
//   return (
//     <div
//       onClick={onClick}
//       className={`p-4 rounded-lg cursor-pointer transition-all transform hover:scale-105 ${
//         isSelected
//           ? "bg-green-500 text-black border-2 border-green-600"
//           : "bg-gray-800 text-white border-2 border-gray-700 hover:border-green-500"
//       }`}
//     >
//       <div className="text-center font-bold text-lg">{category}</div>
//       {isSelected && <div className="text-center text-sm mt-2">✓ Selected</div>}
//     </div>
//   );
// };

// export default CategoryCard;

import React from "react";

const CategoryCard = ({ category, isSelected, onClick }) => {
  const categoryColors = {
    Action: "from-orange-500 to-orange-600",
    Comedy: "from-yellow-500 to-yellow-600",
    Drama: "from-purple-500 to-purple-600",
    Music: "from-red-500 to-red-600",
    Sports: "from-blue-500 to-blue-600",
    Thriller: "from-blue-400 to-blue-500",
    Fantasy: "from-pink-500 to-pink-600",
    Romance: "from-green-500 to-green-600",
  };

  const categoryImages = {
    Action:
      "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=300&fit=crop",
    Comedy:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
    Drama:
      "https://images.unsplash.com/photo-1478720568477-152d9e3287c3?w=400&h=300&fit=crop",
    Music:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop",
    Sports:
      "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=300&fit=crop",
    Thriller:
      "https://images.unsplash.com/photo-1593642532400-2682a8a6b207?w=400&h=300&fit=crop",
    Fantasy:
      "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&h=300&fit=crop",
    Romance:
      "https://images.unsplash.com/photo-1536440936694-aea7d61c5e15?w=400&h=300&fit=crop",
  };

  const gradientClass = categoryColors[category] || "from-gray-500 to-gray-600";
  const imageUrl = categoryImages[category];

  return (
    <div
      onClick={onClick}
      className={`relative h-40 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 border-4 ${
        isSelected ? "border-green-400 shadow-lg shadow-green-500" : "border-transparent"
      }`}
    >
      {/* Background Image */}
      <img
        src={imageUrl}
        alt={category}
        className="w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-70`}
      ></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <h3 className="text-white font-bold text-xl">{category}</h3>
        {isSelected && <p className="text-white text-sm mt-2">✓ Selected</p>}
      </div>
    </div>
  );
};

export default CategoryCard;