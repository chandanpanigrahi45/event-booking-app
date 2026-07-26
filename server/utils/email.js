const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const e = require("express");
dotenv.config()

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})
exports.sendEmail = async (email, otp, type) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'your otp code',
            text: `your otp code is ${otp}`
        };
        await transporter.sendMail(mailOptions);
        console.log(`otp email sent to ${email} for ${type}`);

    }
    catch (Error) {
        console.log(`error while sending the email to ${email} for ${type}`, Error);

    }

};
