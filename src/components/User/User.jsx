import { useParams } from "react-router-dom";

function User() {
  const { userid } = useParams();
  return (
    <div className="p-4 text-gray-900 dark:text-gray-100">User:{userid} </div>
  );
}

export default User;
