export function ok(res, data, meta = {}, status = 200) {
  return res.status(status).json({ ok: true, data, meta, error: null });
}

export function fail(status, code, message, details = null) {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  error.details = details;
  return error;
}
