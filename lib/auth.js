import { betterAuth } from "better-auth"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { admin } from "better-auth/plugins"

const client = new MongoClient(process.env.MONGODB_URL)
const db = client.db("rentora")

const SIGNUP_ROLES = ["customer", "owner"]

export const auth = betterAuth({
  user: {
    additionalFields: {
      requestedRole: {
        type: "string",
        required: false,
        input: true,
        returned: false,
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
      address: {
        type: "string",
        required: false,
        input: true,
      },
      bio: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const requestedRole = user.requestedRole
          delete user.requestedRole

          return {
            data: {
              role: SIGNUP_ROLES.includes(requestedRole)
                ? requestedRole
                : "customer",
            },
          }
        },
      },
      update: {
        before: async (user) => {
          delete user.requestedRole
        },
      },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  plugins: [admin({ defaultRole: "customer" })],
  database: mongodbAdapter(db, {
    client,
  }),
})
