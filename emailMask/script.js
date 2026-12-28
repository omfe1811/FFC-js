let email = "apple.pie@example.com";
function maskEmail(email) {
	let user = email.slice(0, email.indexOf("@"));
	return (
		user[0] +
		"*".repeat(user.length - 2) +
		user[user.length - 1] +
		email.slice(email.indexOf("@"))
	);
}
console.log(maskEmail(email));
