"use client";

import { useState } from "react";

export default function Page() {
  const [embedCodes, setEmbedCodes] = useState("");
  const [frames, setFrames] = useState([]);
  const [showControls, setShowControls] = useState(true);

  const generateFrames = () => {
    const splitEmbeds = embedCodes
      .split(/\n\s*\n/)
      .map((code) => code.trim())
      .filter(Boolean);

    setFrames(splitEmbeds);
  };

  const clearCookies = () => {
    document.cookie.split(";").forEach((c) => {
      document.cookie = c
        .replace(/^ +/, "")
        .replace(/=.*/, `=;expires=${new Date(0).toUTCString()};path=/`);
    });
    alert("Cookies cleared");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Embed Everything
          </h1>
          <p className="text-gray-600 mt-2">
            Paste multiple iframe codes and preview them responsively
          </p>

          {!showControls && (
            <button
              onClick={() => setShowControls(true)}
              className="mt-4 text-sm text-blue-600 underline hover:text-blue-800"
            >
              Show Controls
            </button>
          )}
        </header>

        {/* Controls */}
        {showControls && (
          <div className="bg-white rounded-2xl shadow-lg p-5 md:p-6 mb-10 space-y-4">
            <div className="flex flex-col md:flex-row md:items-end gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">
                  Embed Codes (full iframe, separated by blank line)
                </label>
                <textarea
                  rows={10}
                  value={embedCodes}
                  onChange={(e) => setEmbedCodes(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Paste iframe codes here"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={generateFrames}
                className="bg-black text-white px-6 py-2 rounded-xl hover:bg-gray-800 transition"
              >
                Generate Embeds
              </button>

              <button
                onClick={() => setShowControls(false)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-xl hover:bg-gray-300 transition"
              >
                Hide Controls
              </button>

              <button
                onClick={clearCookies}
                className="bg-red-500 text-white px-6 py-2 rounded-xl hover:bg-red-600 transition"
              >
                Clear Cookies
              </button>
            </div>
          </div>
        )}

        {/* Result Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {frames.map((code, i) => (
            <div key={i} className="bg-white rounded-2xl shadow overflow-hidden">
              <div className="relative w-full aspect-video">
                <div
                  className="absolute inset-0 [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
                  dangerouslySetInnerHTML={{ __html: code }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
