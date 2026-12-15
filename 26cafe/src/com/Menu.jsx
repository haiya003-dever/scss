function Menu({ item }) {
  return (
    <div className="menu">
      <img src={item.img} />
      <p>{item.name}</p>
      <p>{item.price}</p>
    </div>
  );
}
export default Menu;
