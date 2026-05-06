export default function Home() {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">

            <h1 className="text-4xl font-bold text-blue-600 mb-4">
                Minha Home
            </h1>

            <p className="text-gray-700 mb-6">
                Projeto com React + Tailwind
            </p>

            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                Clique aqui
            </button>

        </div>
    );
}