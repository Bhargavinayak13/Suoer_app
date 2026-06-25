// Mock News API
export const fetchTopHeadlines = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          title: "Technology Breakthrough: AI Makes Major Advances",
          description:
            "Researchers announce new AI system that can diagnose diseases faster than doctors.",
          source: { name: "Tech Today" },
          urlToImage:
            "https://images.unsplash.com/photo-1677442d019cecf8d4ea897b0ed5eac35920ce2c6?w=400&h=300&fit=crop",
        },
        {
          title: "Global Climate Summit Reaches Historic Agreement",
          description:
            "World leaders commit to reduce carbon emissions by 50% by 2030.",
          source: { name: "News World" },
          urlToImage:
            "https://images.unsplash.com/photo-1569163139394-de4798aa62b2?w=400&h=300&fit=crop",
        },
        {
          title: "Stock Markets Hit Record Highs",
          description:
            "Investor confidence boosts major indices to unprecedented levels.",
          source: { name: "Business News" },
          urlToImage:
            "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=300&fit=crop",
        },
        {
          title: "Space Agency Launches Mars Exploration Mission",
          description:
            "Latest rover aims to find evidence of ancient life on the red planet.",
          source: { name: "Space Updates" },
          urlToImage:
            "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=300&fit=crop",
        },
        {
          title: "Championship Team Wins Historic Victory",
          description: "Underdog team defeats favorites to win the championship.",
          source: { name: "Sports Central" },
          urlToImage:
            "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=300&fit=crop",
        },
      ]);
    }, 500);
  });
};