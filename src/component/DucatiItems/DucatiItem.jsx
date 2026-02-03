import "./DucatiItem.css";

export default function DucatiItem({ ducati }) {
  return (
    <>
      <div className="card">
        <div className="card-image">
          <img src={ducati.imageUrl} alt={ducati.name} />
        </div>

        <div className="card-body">
          <h1>{ducati.name}</h1>
          <p className="meta">
            {ducati.type} • {ducati.year}
          </p>
          <p className="desc">{ducati.description}</p>
        </div>
      </div>
    </>
  );
}