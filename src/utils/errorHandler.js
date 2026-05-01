export function handleError(err) {
  if (err.response) {
    return err.response.data.message || "Server error";
  }
  return "Network error";
}