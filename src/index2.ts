import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface userInfo {
    firstName : string,
    lastName : string
}

async function updateUser(email : string, {
    firstName,
    lastName
}:userInfo) {
    const res = await prisma.user.update({
        where: {email: email},
        data:{
            firstName: firstName,
            lastName: lastName
        }
    })
    console.log(res);
}

updateUser("pinku@gmal.com",{firstName: "pinku ji", lastName: "verma ji"})