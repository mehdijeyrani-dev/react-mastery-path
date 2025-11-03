import { useUser } from "../hooks/useUser";

const UserProfile = () => {
  const { username } = useUser(); // Direct access without prop drilling

  return <p>User name: {username}</p>;
};

export default UserProfile;
