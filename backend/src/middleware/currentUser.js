export function currentUser(req, res, next) {
  req.userId = 1;
  next();
}
