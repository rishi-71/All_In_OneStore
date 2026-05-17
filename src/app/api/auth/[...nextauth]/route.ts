import NextAuth , {NextAuthOptions}from "next-auth";
import Google from "next-auth/providers/google";

export const authOptions : NextAuthOptions = {
    providers : [
        Google({
            clientId : process.env.GOOGLE_CLIENT_ID as string,
            clientSecret : process.env.GOOGLE_CLIENT_SECRET as string,
        }),
    ],
    callbacks: {
        async session({session}){
            const adminEmails = ["rishikeshpatole99@gmail.com"];

            if(session.user?.email){
                session.user.isAdmin = adminEmails.includes(session.user.email);
            }
            return session;
        },
    },
};

const handler = NextAuth(authOptions);
export {handler as GET, handler as POST};