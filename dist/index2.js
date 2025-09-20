"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function updateUser(email, { firstName, lastName }) {
    const res = await prisma.user.update({
        where: { email: email },
        data: {
            firstName: firstName,
            lastName: lastName
        }
    });
    console.log(res);
}
updateUser("pinku@gmal.com", { firstName: "pinku ji", lastName: "verma ji" });
//# sourceMappingURL=index2.js.map