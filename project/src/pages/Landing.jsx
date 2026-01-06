import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// images from assets
import addTasks from "../assets/addtasks.svg";
import checkboxes from "../assets/checkboxes.svg";
import progressIndicator from "../assets/progressindicator.svg";
import sorting from "../assets/sorting.svg";
import startingWork from "../assets/startingwork.svg";

function Landing() {
  const navigate = useNavigate();

  const images = [
    startingWork,
    addTasks,
    checkboxes,
    progressIndicator,
    sorting,
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-emerald-100 to-lime-200 px-6">

      {/* TOP CENTER TITLE */}
      <div className="pt-10 text-center">
        <h1 className="text-5xl font-extrabold text-slate-800">
          FOCUS<span className="text-green-700">-TODO</span>
        </h1>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl w-full mx-auto py-14 flex flex-col lg:flex-row items-center gap-16">

        {/* LEFT SIDE */}
        <div className="flex-1">
          <p className="text-slate-700 mb-2 text-lg">
            Plan better. Focus more. Get things done — without stress.
          </p>

          <p className="text-slate-600 mb-8">
            Built to help you stay consistent, every single day.
          </p>

          {/* FEATURES */}
          <div className="space-y-3 mb-8">
            <p className="text-slate-700 text-lg">🚀 Turn plans into action</p>
            <p className="text-slate-700 text-lg">🎯 Stay focused, one task at a time</p>
            <p className="text-slate-700 text-lg">📈 See your progress grow</p>
            <p className="text-slate-700 text-lg">✅ Track completed tasks instantly</p>
          </div>

          {/* CTA */}
          <button
            onClick={() => navigate("/tasks")}
            className="bg-green-700 text-white px-10 py-3 rounded-2xl font-semibold shadow-lg hover:bg-green-800 hover:scale-105 transition-all duration-300"
          >
            Get Started →
          </button>

          {/* TRUST LINE */}
          <p className="mt-3 text-sm text-slate-600">
            No login required • Simple & fast
          </p>
        </div>

        {/* RIGHT SIDE - IMAGE SLIDESHOW */}
        <div className="flex-1 flex justify-center">
          <img
            key={currentImage}
            src={images[currentImage]}
            alt="Todo illustration"
            className="w-full max-w-md transition-opacity duration-700 ease-in-out drop-shadow-xl"
          />
        </div>

      </div>
    </div>
  );
}

export default Landing;
