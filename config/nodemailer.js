import nodemailer from 'nodemailer';
import { EMAIL_PASSWORD } from './env.js';

export const accountEmail = 'zainalik157@gmail.com';


const transporter = nodemailer.createTransport({
  service: 'gmail', // Use your email service provider
    auth: {
        user: accountEmail, // Replace with your email user
        pass: EMAIL_PASSWORD, // Replace with your email password
    },
});
export default transporter;