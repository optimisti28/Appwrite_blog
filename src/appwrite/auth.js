// File: src/appwrite/auth.js
// All user work (sign up, login, logout) stays in this one file,
// so if we leave Appwrite later, we change only this file.

import conf from "../conf/conf.js";
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    // runs by itself when the object is made
    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)         // where Appwrite is
            .setProject(conf.appwriteProjectId);   // which project is ours
        this.account = new Account(this.client);
    }

    // sign up
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create({
                userId: ID.unique(),   // every user needs a different ID
                email,
                password,
                name,
            });

            if (userAccount) {
                // log in straight away, so the user need not do it again
                return this.login({ email, password });
            } else {
                return userAccount;
            }
        } catch (error) {
            throw error;   // let the page show the problem
        }
    }

    // log in
    async login({ email, password }) {
        try {
            // new name of createEmailSession used in the video
            return await this.account.createEmailPasswordSession({ email, password });
        } catch (error) {
            throw error;
        }
    }

    // is someone logged in?
    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error", error);
        }
        return null;   // null means nobody is logged in
    }

    // log out from all devices
    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite service :: logout :: error", error);
        }
    }
}

// make one object here, so other files can use it directly
const authService = new AuthService();

export default authService;