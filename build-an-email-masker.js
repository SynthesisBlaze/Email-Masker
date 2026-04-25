
function maskEmail (email){
  let cut = email.substring(1, email.indexOf("@")- 1);
  let mask = "*"
  return email.replace(cut, mask.repeat(cut.length))
}

let email = "example@example.com";

console.log(maskEmail(email))

