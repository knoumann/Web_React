import { useEffect, useState } from "react";
import { Link } from "react-router";
import HeroSection from "../../components/HeroSection";
import { fetchAllPosts } from "../../network/api";

const categories = [
  {
    title: "Trending Now",
    movies: [
      { title: "Movie 1", image: "https://wallpapercave.com/wp/wp9111427.jpg" },
      { title: "Movie 2", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
      { title: "Movie 3", image: "https://wallpapercave.com/wp/wp4320046.jpg" },
      { title: "Movie 4", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
      { title: "Movie 1", image: "https://wallpapercave.com/wp/wp9111427.jpg" },
      { title: "Movie 2", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
      { title: "Movie 3", image: "https://wallpapercave.com/wp/wp4320046.jpg" },
      { title: "Movie 4", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
    ],
  },
  {
    title: "Top Rated",
    movies: [
      { title: "Movie 5", image: "https://wallpapercave.com/wp/wp4320046.jpg" },
      { title: "Movie 6", image: "https://wallpapercave.com/wp/wp9111427.jpg" },
      { title: "Movie 7", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
      { title: "Movie 8", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
      { title: "Movie 1", image: "https://wallpapercave.com/wp/wp9111427.jpg" },
      { title: "Movie 2", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
      { title: "Movie 3", image: "https://wallpapercave.com/wp/wp4320046.jpg" },
      { title: "Movie 4", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
    ],
  },
  {
    title: "New Releases",
    movies: [
      { title: "Movie 9", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
      {
        title: "Movie 10",
        image: "https://wallpapercave.com/wp/wp9111427.jpg",
      },
      {
        title: "Movie 11",
        image: "https://wallpapercave.com/wp/wp4320046.jpg",
      },
      {
        title: "Movie 12",
        image: "https://wallpapercave.com/wp/wp4320046.jpg",
      },
      { title: "Movie 1", image: "https://wallpapercave.com/wp/wp9111427.jpg" },
      { title: "Movie 2", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
      { title: "Movie 3", image: "https://wallpapercave.com/wp/wp4320046.jpg" },
      { title: "Movie 4", image: "https://wallpapercave.com/wp/wp1917154.jpg" },
    ],
  },
];

const UserDashboard = () => {
  // const [selectedCategory, setSelectedCategory] = useState(null);
  const [posts, setPosts] = useState([]);

  const handleApi = async () => {
    const data = await fetchAllPosts();
    console.log("🚀 ~ handleApi ~ data:", data);
    setPosts(data.data);
  };

  useEffect(() => {
    handleApi();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Banner */}
      {/* <div className="relative h-[500px] bg-cover bg-center flex items-end p-10"
        style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?movies')" }}>
        <div className="bg-black bg-opacity-50 p-4 rounded-lg">
          <h1 className="text-4xl font-bold">Welcome to Netflix</h1>
          <p className="text-lg mt-2">Watch your favorite movies and shows anytime, anywhere.</p>
          <button className="mt-4 bg-red-600 px-4 py-2 rounded-lg text-white hover:bg-red-700">
            Watch Now
          </button>
        </div>
      </div> */}
      <HeroSection />

      {/* Movie Categories */}
      <div className="p-6 space-y-6">
        {categories?.map((category, index) => (
          <div key={index}>
            <h2 className="text-2xl font-bold mb-2 text-white">
              {category.title}
            </h2>
            <div className="flex space-x-4 overflow-x-scroll no-scrollbar">
              {posts.map((movie, idx) => (
                <div
                  key={idx}
                  className="w-48 h-64 bg-gray-800 rounded-lg flex items-center justify-center relative group transition-transform duration-300 hover:scale-110 hover:z-10"
                >
                  <Link
                    to={`/movie/${movie.title}`}
                    className="hover:text-red-500 transition w-full h-full"
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover rounded-lg transition-opacity duration-300 group-hover:opacity-75"
                    />
                    {/* Movie Title Overlay */}
                    <div className="absolute bottom-0 bg-black bg-opacity-50 text-white w-full text-center p-2 transition-opacity duration-300 group-hover:bg-opacity-80">
                      {movie.title}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
