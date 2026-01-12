const Usercard = ({ username, userage, usercity, admin }) => {
  return (
    <div className="p-5 border rounded-xl bg-white">
        <p className="text-lg mt-4">User Name: {username} </p>
      

      <p className="text-lg mt-4">
        Age: <span className="font-semibold">{userage}</span>
      </p>

      <p className="text-lg mt-4">
        City: {usercity}
      </p>

      {admin ? (
  <span className="font-semibold text-lg mt-4"> Admin</span>) : null}
</div>
  );
};

export default Usercard;
