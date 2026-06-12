import { supabase } from "@/lib/supabase";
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
        async signIn({ user}){
            if(!user.email || !user.name) return false;

             try {
            const { data: existingUser, error: searchError} = await supabase
            .from('users')
            .select('id')
            .eq('email',user.email)
            .maybeSingle();

            if(searchError){
                console.error("Database search error:", searchError);
                return false;
            }

            if(!existingUser) {
                const adminEmails = ["rishikeshpatole99@gmail.com"];
                const userRole = adminEmails.includes(user.email) ? 'admin' : 'customer';

                const { error: insertError} = await supabase
                .from('users')
                .insert([{
                    name: user.name,
                    email: user.email,
                    role: userRole
                }]);

                if(insertError) {
                    console.error("Error inserting user into database: ", insertError);
                    return false;
                }
               
            }
             return true;
        } catch (error) {
            console.error("Authentication lifecycle error:",error);
            return false;
        }
        
    },
    async session({ session }) {
        const adminEmails = ["rishikeshpatole99@gmail.com"];
        if(session.user?.email) {
            session.user.isAdmin = adminEmails.includes(session.user.email);
        }
        return session;                 
    }
    },
};

const handler = NextAuth(authOptions);
export {handler as GET, handler as POST};