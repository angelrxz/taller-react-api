function ErrorMessage({ message }) {
  return (
    <div className="state-message state-message--error">
      <p>No se pudo cargar la informacion.</p>
      <p className="state-message__detail">{message}</p>
    </div>
  )
}

export default ErrorMessage
