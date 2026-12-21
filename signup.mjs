const localPartSegment = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+$/i;
const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

export function validateEmail(email) {
  const address = email.trim();
  if (!address) return "メールアドレスを入力してください";

  const [local, domain, extra] = address.split("@");
  if (
    extra !== undefined ||
    !local.split(".").every(segment => localPartSegment.test(segment)) ||
    !domain?.includes(".") ||
    !domain.split(".").every(label => domainLabel.test(label))
  ) {
    return "メールアドレスの形式を確認してください";
  }
  return "";
}
