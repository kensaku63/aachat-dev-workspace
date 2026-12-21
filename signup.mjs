export function validateEmail(email) {
  return email.trim() ? "" : "メールアドレスを入力してください";
}
