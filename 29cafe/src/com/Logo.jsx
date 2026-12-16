function Logo({ item }) {
  return (
    <>
      <div className="wrap">
        {item.map((logo) => {
          return (
            <div className="menu">
              <img src={logo.img} />
              <p>{logo.name}</p>
              <p>{logo.price}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
export default Logo;
