/* eslint-disable react/prop-types */
const UserList = ({ users }) => {
    if (!Array.isArray(users)) {
        return <p>No users yet</p>;
    }

    return (
        <ul className="list-disc pl-5">
            {users.map((user) => (
                <li key={user._id}>
                    {user.name} — {user.email}
                </li>
            ))}
        </ul>
    );
};

export default UserList;
