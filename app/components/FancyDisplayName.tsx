"use client"

export const FancyDisplayName = () => {


  const getRandomColor = () => {
    const colors = [
      'from-rose-500 to-pink-600',
      'from-amber-500 to-orange-600',
      'from-emerald-500 to-teal-600',
      'from-violet-500 to-purple-600',
      'from-cyan-500 to-blue-600',
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg w-full max-w-md">
      <div className={`bg-gradient-to-r ${getRandomColor()} p-6 md:p-8 text-white`}>
        <h2 className="text-2xl font-bold mb-2">Fancy Display</h2>
        <p className="text-white/80 text-sm">Creative name presentation</p>
      </div>
      
      <div className="bg-gradient-to-b from-white to-gray-50 p-6 md:p-8">
        <div className="mb-6">
          <div className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
            Your Name In Style
          </div>
          
          {false ? (
            <div className="relative">
              <div className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight leading-tight">
                "name"
              </div>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-60"></div>
            </div>
          ) : (
            <div className="text-3xl font-bold text-gray-300 italic">
              Waiting for your name...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
