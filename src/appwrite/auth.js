import conf from "../config/Config";
import { Client, Account, ID } from "appwrite";

// const client = new Client()
//     .setEndpoint(conf.appWriteUrl)
//     .setProject(conf.appWriteProjectId);

// const account = new Account(client);
// const user = await account.create(
//     ID.unique(),
//     "user@example.com",
//     "password"
// );

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appWriteUrl)
            .setProject(conf.appWriteProjectId);
        this.account = new Account(this.client);
    }


    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) { // call another method
                return this.login({ email, password });
            } else {
                return userAccount;
            }
        } catch (error) {
            // console.error("Error creating user:", error);
            throw error;
        }
    }
    async login({ email, password }) {
        try {
            const session = await this.account.createEmailPasswordSession(email, password);
            return session;
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            return null;
        }
    }

    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
            throw error;
        }
    }
}

const authService = new AuthService();

export default authService

