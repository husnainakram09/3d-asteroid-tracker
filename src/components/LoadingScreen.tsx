export const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-[1000]">
      <div className="bg-black/90 border-2 border-cyan-400 rounded-xl px-12 py-8 text-cyan-400 text-center">
        <div className="text-xl mb-4">Loading NASA Data...</div>
        <div className="w-10 h-10 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin mx-auto" />
      </div>
    </div>
  );
};
