
function Card(props) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-xl transition duration-300">
      <h2 className="text-xl font-bold text-slate-800 mb-3">
        {props.title}
      </h2>

      <p className="text-slate-600 leading-relaxed">
        {props.description}
      </p>
    </div>
  );
}

export default Card;
