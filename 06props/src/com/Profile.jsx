function Profile(props) {
  return (
    <div>
      <p>이름 : {props.name}</p>
      <p>위치 : {props.location}</p>
      <p>전화번호 : {props.phone}</p>
    </div>
  );
}
export default Profile;
