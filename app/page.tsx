import { UserForm } from "./components/UserForm";
import { DisplayName } from "./components/DisplayName";
import { FancyDisplayName } from "./components/FancyDisplayName";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Modern Name Display
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Enter your name in the form and see it displayed in two different stylish components
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left column - Form */}
          <div className="lg:w-1/3">
            <UserForm />
          </div>

          {/* Right column - Displays */}
          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <DisplayName />
              <FancyDisplayName />
            </div>

            {/* Instructions panel */}
            <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl shadow-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">How It Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col">
                  <div className="text-2xl font-bold text-indigo-300 mb-2">1</div>
                  <h4 className="font-bold mb-2">Enter Your Name</h4>
                  <p className="text-gray-300 text-sm">Type any name into the form and submit it.</p>
                </div>
                <div className="flex flex-col">
                  <div className="text-2xl font-bold text-indigo-300 mb-2">2</div>
                  <h4 className="font-bold mb-2">Watch It Appear</h4>
                  <p className="text-gray-300 text-sm">See your name displayed in two unique styles.</p>
                </div>
                <div className="flex flex-col">
                  <div className="text-2xl font-bold text-indigo-300 mb-2">3</div>
                  <h4 className="font-bold mb-2">Try Different Names</h4>
                  <p className="text-gray-300 text-sm">Experiment with various names to see the effects.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
