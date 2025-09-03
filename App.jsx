import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [h1, setH1] = useState("");
  const [h2, setH2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (h1 === "" || h2 === "") {
      toast.error("⚠️ Please enter both marks before calculating!", {
        style: { background: "#1f2937", color: "#f87171" }, // custom colors
      });
      return;
    }

    const n1 = parseFloat(h1);
    const n2 = parseFloat(h2);

    if (n1 < 0 || n1 > 100 || n2 < 0 || n2 > 100) {
      toast.error("❌ Marks must be between 0 and 100 only!", {
        style: { background: "#1f2937", color: "#facc15" }, // gray bg + yellow text
      });
      return;
    }

    const res = ((n1 + n2) / 200) * 40;
    setResult(res.toFixed(2));

    toast.success("✅ Marks calculated successfully!", {
      style: { background: "#1f2937", color: "#4ade80" }, // green text
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Toast container */}
      <Toaster position="top-center" reverseOrder={false} />

      <div className="bg-gray-950 border border-gray-700 shadow-2xl rounded-2xl p-8 w-96">
        <h1 className="text-center font-extrabold text-3xl mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-transparent bg-clip-text animate-pulse">
          INTERNAL MARK CALCULATOR
        </h1>

        <div className="space-y-4">
          <input
            className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            type="number"
            value={h1}
            placeholder="Enter IAT-1 Mark (0-100)"
            onChange={(e) => setH1(e.target.value)}
            min="0"
            max="100"
          />
          <input
            className="w-full px-4 py-2 border border-gray-700 rounded-lg bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
            type="number"
            value={h2}
            placeholder="Enter IAT-2 Mark (0-100)"
            onChange={(e) => setH2(e.target.value)}
            min="0"
            max="100"
          />

          <button
            className="w-full py-2 rounded-lg text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 hover:from-red-500 hover:via-pink-500 hover:to-purple-600 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={calculate}
           
          >
            Calculate
          </button>
        </div>

        {result !== null && (
          <div className="text-center mt-6">
            <h1 className="text-2xl font-bold">
              Result:{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_5px_#22d3ee]">
                {result}
              </span>
            </h1>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
