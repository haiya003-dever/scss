function Coffee({ menus }) {
  const item = menus.filter((menu) => {
    return menu.category === "커피";
  });

  return (
    <>
      {item.map((one) => {
        return <p>{one.name}</p>;
      })}
    </>
  );
}
export default Coffee;
