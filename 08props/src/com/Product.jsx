function Product({ name, price, detail, image }) {
  return (
    <div className="item">
      <h3>상품명 : {name}</h3>
      <p>가격 : {price} </p>
      <p>상품설명 : {detail}</p>
      <div>{image}</div>
    </div>
  );
}
export default Product;
