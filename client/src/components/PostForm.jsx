import { useState } from "react";

function PostForm({ disabled, onSubmit }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!content.trim()) {
      setError("Текст допису не може бути порожнім.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      await onSubmit(content);
      setContent("");
    } catch (submitError) {
      setError(submitError.message || "Не вдалося створити допис.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="card-header">
        <h3>Створити допис</h3>
        <span>Поділіться оновленням із мережею.</span>
      </div>

      <textarea
        rows="4"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Що відбувається у вашому проєкті сьогодні?"
        disabled={disabled || submitting}
      />

      {error ? <p className="form-error">{error}</p> : null}

      <button className="button button-primary" type="submit" disabled={disabled || submitting}>
        {submitting ? "Публікація..." : "Опублікувати допис"}
      </button>
    </form>
  );
}

export default PostForm;
