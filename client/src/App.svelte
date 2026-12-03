<script>
    import { toast, Toaster } from "svelte-sonner";
    import { Router, Link, Route, navigate } from "svelte-routing";
    import Home from "./pages/home/Home.svelte";
    import Authentication from "./pages/authentication/Authentication.svelte";
    import PrivateRoute from "./components/PrivateRoute/PrivateRoute.svelte";
    import { onMount } from "svelte";
    import { auth } from "./stores/auth/authStore.js";
    import { user } from "./stores/users/usersStore.js";
    import Recipes from "./pages/recipes/Recipes.svelte";

    let checkingSession = $state(true);

    onMount(async () => {
        user.set(await auth.me());
        checkingSession = false;
    });

    const url = "";

    async function handleLogout(){
        await auth.logout();
        user.set(null);
        navigate("/login", { replace: true });
        toast.success("You are now logged out")
    }
</script>

<Toaster />
{#if checkingSession}
    <p>Loading…</p>
{:else}
    <Router {url}>
        <nav>
            {#if $user}
            <Link to="/">Home</Link>
            <Link to="/recipes">Recipes</Link>
            <button onclick={handleLogout}>Logout</button>
            {/if}
        </nav>

        <div>
            <PrivateRoute path="/"><Home /></PrivateRoute>
            <Route path="/login"><Authentication /></Route>
            <PrivateRoute path="/recipes"><Recipes/></PrivateRoute>
        </div>
    </Router>
{/if}

<style>
    nav {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 2rem;
        padding: 1.25rem 0;
    }

    nav :global(a) {
        color: #ffffff;
        font-size: 1.1rem;
        font-weight: 500;
        letter-spacing: 0.03em;
        text-decoration: none;
        padding: 0.4rem 1rem;
        border-radius: 999px;
        transition: background-color 0.2s ease, color 0.2s ease;
    }

    nav :global(a:hover) {
        background-color: rgba(255, 255, 255, 0.12);
    }

    nav :global(a[aria-current="page"]) {
        background-color: #ffffff;
        color: #212121;
    }

    nav button {
        color: #ffffff;
        font: inherit;
        font-size: 1.1rem;
        font-weight: 500;
        letter-spacing: 0.03em;
        background: transparent;
        /* border: 1px solid rgba(255, 255, 255, 0.5); */
        padding: 0.4rem 1rem;
        border-radius: 999px;
        cursor: pointer;
        transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    nav button:hover {
        background-color: rgba(255, 255, 255, 0.12);
        border-color: #ffffff;
    }

    nav button:focus-visible {
        outline: 2px solid #ffffff;
        outline-offset: 2px;
    }
</style>
