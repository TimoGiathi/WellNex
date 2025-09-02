export default function Community() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-purple-700 text-white">
      <h2 className="text-3xl font-bold mb-4">Community & FAQ</h2>
      <div className="bg-white rounded-xl shadow-lg p-8 text-black w-full max-w-lg">
        <h3 className="font-bold mb-2">Frequently Asked Questions</h3>
        <ul className="mb-4">
          <li>What are NCDs?</li>
          <li>How is my data used?</li>
          <li>How do I improve my risk score?</li>
        </ul>
        <h3 className="font-bold mb-2">WHO Open Data</h3>
        <a
          href="https://www.who.int/data/gho/data/themes/noncommunicable-diseases"
          target="_blank"
          className="text-blue-600 underline"
        >
          WHO NCD Data
        </a>
      </div>
    </div>
  );
}
