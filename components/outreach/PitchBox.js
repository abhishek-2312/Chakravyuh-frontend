export default function PitchBox({ pitch }) {
  return (
    <div className="bg-white dark:bg-gray-800
border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg p-6  max-w-2xl">

      <h2 className="text-xl font-bold mb-4">
        AI Generated Outreach
      </h2>

      <div className="bg-gray-50 dark:bg-gray-700
text-gray-700 dark:text-gray-200 p-4 rounded whitespace-pre-line">
        {pitch}
      </div>

      <button
        onClick={() => navigator.clipboard.writeText(pitch)}
        className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
      >
        Copy Pitch
      </button>

    </div>
  );
}