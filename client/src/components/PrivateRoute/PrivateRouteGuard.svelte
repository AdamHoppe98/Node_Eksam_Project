<script>
    import { navigate } from "svelte-routing";
    import { user } from "../../stores/users/usersStore.js";

    let { children } = $props()

    $effect(() => {
        if (!$user) {
            navigate("/login", {
                replace: true,
                state: { from: window.location.pathname },
            })
        }
    });
</script>

{#if $user}
    {@render children()}
{/if}
