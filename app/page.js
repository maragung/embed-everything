"use client";

import { useState } from "react";

export default function Page() {
  const [embedCodes, setEmbedCodes] = useState(`<iframe width="560" height="315" src="https://www.youtube.com/embed/XB9SIhBBV7o?start=37" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

<iframe width="560" height="315" src="https://www.youtube.com/embed/XB9SIhBBV7o?start=120" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`);

  const [frames, setFrames] = useState([]);

  const generateFrames = () => {
    const splitEmbeds = embedCodes
      .split(/\n\s*\n/)
      .map(code => code.trim())
      .filter(Boolean);

    setFrames(splitEmbeds);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Multi Embed Frame Generator
          </h1>
          <p className="text-gray-600 mt-2">
            Paste multiple iframe codes (one per block) and preview them instantly
          </p>
        </header>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg p-5 md:p-6 mb-10">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Embed Codes (full iframe)
              </label>
              <textarea
                rows={10}
                value={embedCodes}
                onChange={(e) => setEmbedCodes(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Paste multiple iframe codes here, separated by a blank line"
              />
            </div>

            <button
              onClick={generateFrames}
              className="w-full md:w-auto bg-black text-white px-6 py-2 rounded-xl hover:bg-gray-800 transition"
            >
              Generate Embeds
            </button>
          </div>
        </div>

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
