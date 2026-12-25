let email = "olga@gmail.com";
let user = email.slice(0, email.indexOf("@"));
let domain = email.slice(email.indexOf("@"));
console.log(user, domain);
