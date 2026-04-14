const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export async function request(path, options = {}) {
  const { body, headers, ...rest } = options;
  const config = {
    ...rest,
    headers: {
      ...(headers || {})
    }
  };

  if (body !== undefined) {
    config.body = JSON.stringify(body);
    config.headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE_URL}${path}`, config);
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json") ? await response.json() : await response.text();

  if (!response.ok) {
    throw new Error(payload?.message || "Не вдалося виконати запит.");
  }

  return payload;
}
