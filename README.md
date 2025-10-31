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

Add imagekit config in .env(hidden).

Install Next.js SDK
npm install @imagekit/next

Head over to Imagekit documentation for Next.js->Uploading files

Upload Flow Overview(Image-kit):
Here’s how the upload process using the SDK works:

1. Client Request for Auth Parameters
The client component calls an API route to fetch the authentication parameters.
You can implement your own application logic within this route to authenticate the user.
After that, use getUploadAuthParams to generate the upload credentials.

2. File Upload
Once the client has the auth parameters, it can call the .upload function with the necessary data.

Generating Authentication Parameters:
Create an API route at: app/api/upload-auth/route.ts (for App Router)

create an API route for GET and POST requests for operations on videos at:
api/video/route.ts
Setup get and post requests

With this, the backend part is finished.