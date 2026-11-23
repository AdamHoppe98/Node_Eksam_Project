<script>
    import { Route } from "svelte-routing";
    import PrivateRouteGuard from "./PrivateRouteGuard.svelte";


    let { path, children } = $props();
    
</script>

<Route {path}>
    <PrivateRouteGuard>
        {@render children()}
    </PrivateRouteGuard>
</Route>
