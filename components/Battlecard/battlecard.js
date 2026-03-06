export default function BattleCard({ competitor, weaknesses, advantages, strategy }) {
  return (
    <div className="bg-white dark:bg-gray-800
border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg p-6  max-w-xl">

      <h2 className="text-2xl font-bold mb-4">
        Competitor: {competitor}
      </h2>

      <div className="mb-4">
        <h3 className="font-semibold text-red-600 mb-2">
          Weaknesses
        </h3>

        <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
          {weaknesses.map((w, index) => (
            <li key={index}>{w}</li>
          ))}
        </ul>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold text-green-600 mb-2">
          Your Advantages
        </h3>

        <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300">
          {advantages.map((a, index) => (
            <li key={index}>{a}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-blue-600 mb-2">
          Attack Strategy
        </h3>

        <p className="text-gray-700 dark:text-gray-300">
          {strategy}
        </p>
      </div>

    </div>
  );
}