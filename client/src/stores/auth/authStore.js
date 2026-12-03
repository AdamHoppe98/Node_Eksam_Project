import { writable } from "svelte/store";
import { BASE_URL } from "../environmentVariablesStore.js";
import { fetchGet, fetchPost } from "../../util/fetch.js";
const AUTH_URL = "auth";

async function signup(username = "", password = "", email = "") {
    return await fetchPost(`${AUTH_URL}/signup`, { username, password, email });
    
}

async function login(username = "", password = "") {
    return await fetchPost(`${AUTH_URL}/login`, { username, password })
}


async function me() {
    try {
        const response = await fetchGet(`${AUTH_URL}/me`);
        return response.data ?? null;
    } catch {
        return null; 
    }
}

async function logout(){
    return await fetchPost(`${AUTH_URL}/logout`);
}

function authCustomStore() {
    const { subscribe, set, update } = writable();

    return {
        subscribe,
        signup,
        login,
        me,
        logout,
    }
}

export const auth = authCustomStore();