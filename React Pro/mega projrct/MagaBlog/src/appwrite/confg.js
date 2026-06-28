import conf from '../conf/conf.js';
import { Client, ID, Databases, Storage, Query } from 'appwrite';

export class Service {
    client = new Client();
    databases;
    storage;

    constructor() {
        this.client
            .setEndpoint(conf.APPWRITE_URL)
            .setProject(conf.APPWRITE_PROJECT_ID);
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }
    async createPost({ title, path, content, featuredImage, status, userId }) {
        try {
                return await this.databases.createDocument(
                conf.APPWRITE_DATABASE_ID,
                conf.APPWRITE_COLLECTION_ID,
                path,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                }
            )
        } catch (error){
            console.log("Appwrite Services :: CreatPost :: err")
        }
    }

    async updatePost( slugs,{ title, content, featuredImage, status }) {
        try {
            return await this.databases.updateDocument(
                conf.APPWRITE_DATABASE_ID,
                conf.APPWRITE_TABLES_ID,
                slugs,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        }
        catch (error) {
            console.log("Appwrite Services :: UpdatePost :: err")
        }
    }
    async deletePost( path) {
        try {
            await this.databases.deleteDocument(
                conf.APPWRITE_DATABASE_ID,
                conf.APPWRITE_TABLES_ID,
                path
            )
            return true;
        }
        catch (error) {
            console.log("Appwrite Services :: DeletePost :: err")
            return false;
        }


    }
    async getPosts(path) {
        try {
            return await this.databases.getDocument(
                conf.APPWRITE_DATABASE_ID,
                conf.APPWRITE_TABLES_ID,
                path,
            )
        } catch (error) {
            console.log("Appwrite Services :: GetPosts :: err")
        }
    }
    async getPosts(queries = [Query.equal('status', 'active')]) {
        try {
            return await this.databases.listDocuments(
                conf.APPWRITE_DATABASE_ID,
                conf.APPWRITE_TABLES_ID,
                queries

            )

        } catch (error) {
            console.log("Appwrite Services :: GetPosts :: err")
            return false;

        }


    }

    // Fill Uplodad Service
    async uploadFile(file) {
        try {
            return await this.storage.createFile(
                conf.APPWRITE_BUCKET_ID,
                ID.unique(),
                file,
            )

        } catch (error) {
            console.log("Appwrite Services :: UploadFile :: err")
            return false;
        }
    }

    async deleteFile(fileId) {
        try {
            await this.storage.deleteFile(
                conf.APPWRITE_BUCKET_ID,
                fileId,
            )
            return true;
            
        } catch (error) {
            console.log("Appwrite Services :: DeleteFile :: err")
            return false;
        }
    }
    async getFilePreview(fileId) {
        try {
            return this.storage.getFilePreview(
                conf.APPWRITE_BUCKET_ID,
                fileId,
            )
        } catch (error) {
            console.log("Appwrite Services :: GetFilePreview :: err")
            return false;
            
        }
    }

}

export const service = new Service();
export default service;