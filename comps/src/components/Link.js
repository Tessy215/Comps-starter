import useNavigation from "../hooks/use-navigation";
import classNames from "classnames";

function Link({ to, children,className,activeClassName }) {
    const { navigation,currentPath } = useNavigation();
    const classes = classNames(
        "text-blue-500",
        className,
        currentPath === to && activeClassName
    )

    const handleClick = (event) => {
        if(event.meta || event.ctrlKey){
            return;
        }
        event.preventDefault();
        navigation(to);
    }
    return (
        <a  className={classes} href={to} onClick={handleClick}>{children}</a>
    )
}

export default Link;