<script>
    import { Toaster } from "svelte-sonner";
    import { Router, Link, Route } from "svelte-routing";
    import Home from "./pages/Home/Home.svelte";
    import Authentication from "./pages/Authentication/Authentication.svelte";
    import PrivateRoute from "./components/PrivateRoute/PrivateRoute.svelte";
    import { onMount } from "svelte";
    import { auth } from "./stores/auth/authStore.js";
    import { user } from "./stores/users/usersStore.js";

    let checkingSession = $state(true);

    onMount(async () => {
        user.set(await auth.me());
        checkingSession = false;
    });

    const url = "";
</script>

<Toaster />
{#if checkingSession}
    <p>Loading…</p>
{:else}
    <Router {url}>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
        </nav>

        <div>
            <PrivateRoute path="/"><Home /></PrivateRoute>
            <Route path="/login"><Authentication /></Route>
        </div>
    </Router>
{/if}

<style>
</style>
