function Card({ card }) {
  return (
    <>
      {card.map((item) => {
        return (
          <li>
            <h2>{item.title}</h2>
            <p>{item.content}</p>
          </li>
        );
      })}
    </>
  );
}

export default Card;
