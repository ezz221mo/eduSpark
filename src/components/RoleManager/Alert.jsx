import styles from "../../assets/css/RoleManager.module.css"
const Alert = ({ message, type }) => {
  if (!message) return null;

  return (
    <div className={`alert alert-${type}`} id="customAlert" style={{"display": none}}>
      {message}
    </div>
  );
};

export default Alert;