const { sendVerificationEmail } = require("./email.service");
const crypto = require("crypto");// Import the crypto module for generating random bytes
const bcrypt = require("bcrypt");//password hashing library
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// step 1:validate input and register admin
const registerAdmin = async (data) => {
    const { fullName, email, password, phone } = data;

    if (!fullName || !email || !password || !phone) {
        return {
            statusCode: 400,
            success: false,
            message: "All fields are required."
        };
    }



// step 2: Check if email already exists
    const existingAdmin = await prisma.admin.findUnique({
        where: {
            email: email,
        },
    });

    if (existingAdmin) {
        return {
            statusCode: 409,
            success: false,
            message: "Email already registered."
        };
    }

   //step 3: Hash the password using bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log(hashedPassword);
    
        // step 4:save the admin                                                            // step 4: save the admin to the database
   const admin = await prisma.admin.create({
    data: {
        fullName,
        email,
        password: hashedPassword,
        phone,
    
    },
    
});
console.log(admin);

  //  step 5: Generate a verification token 
const token = crypto.randomBytes(32).toString("hex");//generate a random token for the admin
const expiresAt = new Date(//set the token expiration time to 15 minutes from now
    Date.now() + 15 * 60 * 1000
);

//step 6: save the token to the database
await prisma.verificationToken.create({
    data: {
        adminId: admin.id,
        token: token,
        expiresAt: expiresAt,
    },
});
// send verification email to the admin
await sendVerificationEmail(email, token);
return {
    statusCode: 201,
    success: true,
    message: "Admin registered successfully."
}
};


//step 7:  verify email
const verifyEmail = async (token) => {

    const verificationToken = await prisma.verificationToken.findUnique({
        where: {
            token,
        },
    });

    if (!verificationToken) {
        return {
            statusCode: 400,
            success: false,
            message: "Invalid token",
        };
    }

    await prisma.admin.update({
        where: {
            id: verificationToken.adminId,
        },
        data: {
            emailVerified: true,
        },
    });

    await prisma.verificationToken.delete({
        where: {
            token,
        },
    });

    return {
        statusCode: 200,
        success: true,
        message: "Email verified successfully.",
    };
};






module.exports = {
    registerAdmin,
    verifyEmail,
};