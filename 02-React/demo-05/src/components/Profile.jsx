import { useParams } from "react-router-dom";

const Profile = () => {
    let {username} = useParams();
    return (
        <div>
            <p>hello form {username}</p>
        </div>
    );
}

export default Profile;
