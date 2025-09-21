import './card.styles.css';

function Card(prop) {
  console.log('card');

  return (
    <div className="card-container">
      <img
        alt="monster"
        src={`https://robohash.org/${prop.id}?set=set2&size=180x180`}
      />
      <h1> {prop.name}</h1>
      <p>{prop.email}</p>
    </div>
  );
}

export default Card;
