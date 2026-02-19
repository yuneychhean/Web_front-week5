export default function Image({ Info }) {
  return (
    <div>
      <li className="place-item">
        <button>
          <img src={Info.image.src} alt={Info.image.alt} />
          <h3>{Info.name}</h3>
          <p>Class: {Info.class}</p>
          <p>{Info.favorite}</p>
        </button>
      </li>
    </div>
  );
}
