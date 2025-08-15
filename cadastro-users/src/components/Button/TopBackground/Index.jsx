import { TopBackground } from "./style";
import usersImage from "../../../assets/users.png";

function TopBackgroundComponent() {
    return (
        <TopBackground>
            <img src={usersImage} alt="Users" />
        </TopBackground>
    );
}

export default TopBackgroundComponent;