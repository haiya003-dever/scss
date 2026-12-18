import { useParams } from "react-router-dom";
function Detail() {
  const { id } = useParams();
  console.log(id);

  return (
    <>
      <p>디테일페이지입니다</p>
      <p>현재 페이지는 {id}입니다</p>
    </>
  );
}
export default Detail;
