import conf from "../config/Config";
import {Client, ID, Databases, Storage, Query, Permission, Role} from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appWriteUrl)
            .setProject(conf.appWriteProjectId);

        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({
        title,
        slug,
        content,
        featuredImage,
        status,
        userId,
    }) {
        try {
            return await this.databases.createDocument(
                conf.appWriteDatabaseId,
                conf.appWriteCollectionId,
                slug, // <-- Important (used as the document ID)
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                }
            );
        } catch (error) {
            console.log("Appwrite Service :: createPost :: Error", error);
            throw error;
        }
    }

    async updatePost(
        slug,
        {
            title,
            content,
            featuredImage,
            status,
        }
    ) {
        try {
            return await this.databases.updateDocument(
                conf.appWriteDatabaseId,
                conf.appWriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                }
            );
        } catch (error) {
            console.log("Appwrite Service :: updatePost :: Error", error);
            throw error;
        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(
                conf.appWriteDatabaseId,
                conf.appWriteCollectionId,
                slug
            );

            return true;
        } catch (error) {
            console.log("Appwrite Service :: deletePost :: Error", error);
            return false;
        }
    }

    async getPost(slug) {
        try {
            return await this.databases.getDocument(
                conf.appWriteDatabaseId,
                conf.appWriteCollectionId,
                slug
            );
        } catch (error) {
            console.log("Appwrite Service :: getPost :: Error", error);
            return false;
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(
                conf.appWriteDatabaseId,
                conf.appWriteCollectionId,
                queries
            );
        } catch (error) {
            console.log("Appwrite Service :: getPosts :: Error", error);
            return false;
        }
    }

    async uploadFile(file) {
        try {
            return await this.bucket.createFile(
                conf.appWriteBucketId,
                ID.unique(),
                file,
                [Permission.read(Role.any())]
            );
        } catch (error) {
            console.log("Appwrite Service :: uploadFile :: Error", error);
            return false;
        }
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile(
                conf.appWriteBucketId,
                fileId
            );

            return true;
        } catch (error) {
            console.log("Appwrite Service :: deleteFile :: Error", error);
            return false;
        }
    }

    getFilePreview(fileId) {
        // Note: getFilePreview() does image transformations, which Appwrite Cloud
        // only allows on paid plans. getFileView() serves the original file
        // and works on the free plan too.
        return this.bucket.getFileView(
            conf.appWriteBucketId,
            fileId
        ).href;
    }
}

const service = new Service();
export default service;