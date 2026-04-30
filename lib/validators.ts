export function validateEmail(email: string) {
  return typeof email === "string" && email.length >= 5 && email.includes("@");
}

export function validatePassword(password: string) {
  return typeof password === "string" && password.length >= 6;
}

export function validateTodoTitle(title: string) {
  return typeof title === "string" && title.trim().length >= 3;
}
