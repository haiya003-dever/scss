function Book2({ book }) {
  return (
    <>
      <h2>이 책의 이름은 처음 만난 {book.name}입니다</h2>
      <p>이 책은 총 {book.num}페이지로 이루어져 있습니다</p>
    </>
  );
}

export default Book2;
