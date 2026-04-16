
type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
    label: string;
    onClick: () => void;
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    loading?: boolean;
    ariaLabel?: string;
    className?: string;
}

// implicitly - automatically
// props - javascript object
// interface - to define the object shape with respective keys with their types
const Button = ({label, onClick} : ButtonProps) => {

    return (
        <button onClick={onClick}>
            {label}
        </button>
    )
}

export default Button;