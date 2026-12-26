const Card = ({ type, id, data }) => {
  return (
    <div
      style={{
        width: 200,
        borderStyle: "solid",
        borderRadius: 12,
        borderWidth: 2,
        margin: 4,
        display: "grid",
        alignItems: "center",
        justifyContent: "center"
      }}
      className={`card ${type}`}
    >
    <h2>{data.name}</h2>
    <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`} />
    <ul id="card-features">
      <li>&hearts; HP: {data.hp}</li>
      <li>&#9876; Attack: {data.attack}</li>
    </ul>
    </div>
  );
};

export default Card;