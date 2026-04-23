const Card = ({ children }) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md border border-[#e3e8ee] transition hover:shadow-lg">
      {children}
    </div>
  );
};

export default Card;