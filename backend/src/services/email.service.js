const transporter = require("../config/mail");

const sendVerificationEmail = async (email, token) => {

    const verificationLink =
        `http://localhost:5000/api/auth/verify-email?token=${token}`;

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Verify Your Email",
        html: `
            <h2>Welcome to Taxora-AI</h2>

          <p>Please click the button below to verify your email.</p>

            <a href="${verificationLink}">
                Verify Email
            </a>
        `,
    });

};

module.exports = {
    sendVerificationEmail,
};