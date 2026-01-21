import React, { useState } from 'react';
import TopicSelector from './components/TopicSelector';
import ScriptSelector from './components/ScriptSelector';
import ClipDisplay from './components/ClipDisplay';
import { generateTopics, generateScripts, generateClipPrompts } from './api';

function App() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [scripts, setScripts] = useState([]);
  const [selectedScript, setSelectedScript] = useState('');
  const [clips, setClips] = useState([]);

  // Step 1: Generate/Show Topics
  const handleGenerateTopics = async () => {
    setLoading(true);
    try {
      const data = await generateTopics();
      setTopics(data.topics);
    } catch (error) {
      console.error("Failed to generate topics", error);
      alert("Failed to generate topics. Check backend connectivity.");
    }
    setLoading(false);
  };

  // Step 1 -> 2: Select Topic & Generate Scripts
  const handleTopicSelect = async (topic) => {
    setSelectedTopic(topic);
    setStep(2);
    setLoading(true);
    try {
      const data = await generateScripts(topic);
      setScripts(data.scripts);
    } catch (error) {
      console.error("Failed to generate scripts", error);
      alert("Failed to generate scripts.");
      setStep(1); // Go back on error
    }
    setLoading(false);
  };

  // Step 2 -> 3: Select Script & Generate Clips
  const handleScriptSelect = async (script) => {
    setSelectedScript(script);
    setStep(3);
    setLoading(true);
    try {
      const data = await generateClipPrompts(script);
      setClips(data.clips);
    } catch (error) {
      console.error("Failed to generate clips", error);
      alert("Failed to generate clips.");
      setStep(2);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-red-900 selection:text-white">
      <header className="border-b border-zinc-900 bg-zinc-950 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-widest text-red-600 uppercase">
            Horror<span className="text-white">Gen</span>
          </h1>
          <button
            onClick={() => window.location.reload()}
            className="text-xs text-zinc-500 hover:text-white transition-colors"
          >
            Start Over
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {step === 1 && (
          <>
            {topics.length === 0 ? (
              <div className="text-center py-20 space-y-6">
                <h2 className="text-4xl font-extrabold text-white tracking-tighter">Create Your Nightmare</h2>
                <p className="text-zinc-500">Generate AI-optimized horror content for reels in seconds.</p>
                <button
                  onClick={handleGenerateTopics}
                  disabled={loading}
                  className="horror-btn text-lg px-8 py-3"
                >
                  {loading ? "Generating..." : "Generate Topics"}
                </button>
              </div>
            ) : (
              <TopicSelector
                topics={topics}
                onSelect={handleTopicSelect}
                loading={loading} // Actually loading handles step transition loading
              />
            )}
          </>
        )}

        {step === 2 && (
          <ScriptSelector
            scripts={scripts}
            onSelect={handleScriptSelect}
            onBack={() => setStep(1)}
            loading={loading}
          />
        )}

        {step === 3 && (
          <ClipDisplay
            clips={clips}
            onBack={() => setStep(2)}
            loading={loading}
          />
        )}
      </main>
    </div>
  );
}

export default App;
