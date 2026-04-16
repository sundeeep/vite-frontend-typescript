import type { User, UserRole } from "../../types";

interface UserCardProps{
    user: User
}

type UserRoleBadgeColor = Record<UserRole, string>;

// interface UserRoleBadgeColors {
//     admin: string,
//     manager: string,
//     user: string,
//     editor: string
// }

const userRoleBadgeColor: UserRoleBadgeColor = {
    admin: "bg-red-100 text-red-800",
    manager: "bg-blue-100 text-blue-800",
    user: "bg-gray-100 text-gray-800",
    editor: "",
    viewer: ""
}

const UserCard = ({user} : UserCardProps) => {
    return (
        <article>
            <p className={userRoleBadgeColor[user.role]}>{user.role}</p>
        </article>
    )
}

export default UserCard;