run npx-create-next-app@latest .

Install mongoose and bcryptjs
npm i mongoose bcryptjs

Install types for bycryptjs
npm i @types/bcryptjs

Add models

create types.d.ts

create lib/db.ts , add MongoDB connection utility

create next-auth.d.ts

Next-Auth provides login functionality but it does not handle registration by default.

What NextAuth does handle:
NextAuth provides a complete authentication flow for:

- Sign in / Sign out
- Session management
- OAuth providers (Google, GitHub, Discord, etc.)
- Credentials login (email/password, if you implement your own logic)
- JWT or database sessions

NextAuth does not include user registration (sign-up) logic such as:

- Creating new users in your database
- Validating registration input
- Sending email verifications
- Hashing passwords

Those parts are left for you to implement — usually in a custom API route or server action.

Let's provide registration functionality
create app\api\auth\register\route.ts for defining api routes to handle registration.

Provide a utility in lib\auth.ts to provide options for authentication

create "api\auth\[...nextauth]\route.ts". This contains the dynamic route handler for NextAuth.js which will also contain all of your global NextAuth.js configurations.