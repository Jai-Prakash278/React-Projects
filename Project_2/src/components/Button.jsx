import "../Styles/Button.css";


const Button = (props) => {
  return (
    <div>
        <button className={`${props.isOutline ? 'btn-outline' : 'btn'}`}>
            {props.icon}
            {props.text}
        </button>
    </div>
  )
}

export default Button
