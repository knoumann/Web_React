import { FaPlay, FaInfoCircle } from "react-icons/fa";



const HeroSection = () => {
    return (
        <header className="relative h-[85vh] w-full text-white">
            {/* Background Video */}
            <div className="absolute inset-0 overflow-hidden">
                <video
                    className="w-full h-full object-cover brightness-[60%]"
                    autoPlay
                    muted
                    loop
                    poster="https://wallpapercave.com/wp/wp4056399.jpg" // Fallback image before video loads
                >
                    <source src="https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80"></div>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 flex flex-col justify-center h-full max-w-2xl px-8 space-y-4">
                <h1 className="text-5xl font-extrabold">Elephant's Dream</h1>
                <p className="text-lg text-gray-300">
                    Friends Proog and Emo journey inside the folds of a seemingly infinite Machine, exploring the dark and twisted complex of wires, gears, and cogs, until a moment of conflict negates all their assumptions.
                </p>

                <div className="flex space-x-4">
                    <button className="flex items-center px-6 py-2 bg-white text-black rounded-md font-semibold hover:bg-gray-300 transition">
                        <FaPlay className="mr-2" /> Play
                    </button>
                    <button className="flex items-center px-6 py-2 bg-gray-700 text-white rounded-md font-semibold hover:bg-gray-600 transition">
                        <FaInfoCircle className="mr-2" /> More Info
                    </button>
                </div>
            </div>
        </header>
    );
};

export default HeroSection;

