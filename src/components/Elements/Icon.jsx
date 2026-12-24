const Icon = (props) => {
    const {image, name} = props;
    return (
        <img src={image} alt={name} className="w-5 h-5" />
    )
}

export default Icon