import { useState } from "react";

function MessageForm({ disabled, onSubmit }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!text.trim()) {
      setError("Текст повідомлення не може бути порожнім.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      await onSubmit(text);
      setText("");
    } catch (submitError) {
      setError(submitError.message || "Не вдалося надіслати повідомлення.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="card-header">
        <h3>Надіслати повідомлення</h3>
        <span>Напишіть приватне повідомлення вибраному користувачу.</span>
      </div>

      <textarea
        rows="3"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Напишіть повідомлення..."
        disabled={disabled || submitting}
      />

      {error ? <p className="form-error">{error}</p> : null}

      <button className="button button-primary" type="submit" disabled={disabled || submitting}>
        {submitting ? "Надсилання..." : "Надіслати"}
      </button>
    </form>
  );
}

export default MessageForm;
