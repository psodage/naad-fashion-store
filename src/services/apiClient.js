const API_URL = process.env.REACT_APP_API_URL?.replace(/\/$/, '');

export function hasApiConfigured() {
  return Boolean(API_URL);
}

export async function apiGet(path) {
  if (!API_URL) {
    return null;
  }

  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json();
}
