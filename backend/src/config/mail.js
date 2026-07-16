const nodemailer = require("nodemailer");//require the nodemailer

const transporter = nodemailer.createTransport({//Creates a transporter object.
                              //The transporter is responsible for sending emails
    service: "gmail",  //Send emails using my Gmail account.
    auth: {
        user: process.env.EMAIL_USER,//use this creadiential to create the transporter object
        pass: process.env.EMAIL_PASS,
    },
});

module.exports = transporter;