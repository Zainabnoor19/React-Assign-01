import './index.css'

const Button =({value, variant}) => {
  return (
        <button className={`btn ${variant}`}>{value || 'click'}</button>
  )
}

export default Button