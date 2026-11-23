import { writable } from "svelte/store";
import { BASE_URL } from "../environmentVariablesStore.js";
const AUTH_URL = BASE_URL + "auth";

async function signup(username = "", password = "", email = "") {
    const response = await fetch(`${AUTH_URL}/signup`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify({ username, password, email }),
    });

    const result = await response.json();

    return result
}

async function login(username = "", password = "") {
    const response = await fetch(`${AUTH_URL}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify({ username, password })
    })

    const result = await response.json();

    return result;
}
async function me() {
    try {
        const response = await fetch(`${AUTH_URL}/me`, { credentials: "include" });
        if (!response.ok) return null;
        const result = await response.json();
        return result.data;
    } catch {
        return null; 
    }
}

function authCustomStore() {
    const { subscribe, set, update } = writable();

    return {
        subscribe,
        signup,
        login,
        me,
    }
}

export const auth = authCustomStore();