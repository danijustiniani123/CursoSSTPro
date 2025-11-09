export default function ButtonPrimary({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-3xl text-lg font-semibold shadow-lg transform transition-transform active:scale-95"
    >
      {children}
    </button>
  );
}