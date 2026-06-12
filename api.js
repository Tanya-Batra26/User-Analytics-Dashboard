// api.js

import { fetchWithRetry } from "./retry.js";

const USERS_API =
    "https://jsonplaceholder.typicode.com/users";

const POSTS_API =
    "https://jsonplaceholder.typicode.com/posts";

const COMMENTS_API =
    "https://jsonplaceholder.typicode.com/comments";

export async function getUsers() {

    return await fetchWithRetry(USERS_API);
}

export async function getPosts() {

    return await fetchWithRetry(POSTS_API);
}

export async function getComments() {

    return await fetchWithRetry(COMMENTS_API);
}