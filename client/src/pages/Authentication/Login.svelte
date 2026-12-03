<script>
    let { onFlip, onLogin, isLoading } = $props();

    let usernameInput = $state("");
    let passwordInput = $state("");
</script>

<div class="login-card">
    {#if !isLoading}
        <div class="welcome-message">
            <h1 class="text-3xl font-bold">Welcome back!</h1>
            <p class="text-center">Log in to continue.</p>
        </div>
        <input
            placeholder="Username"
            bind:value={usernameInput}
            class="login-input login-size"
        />
        <input
            placeholder="Password"
            bind:value={passwordInput}
            class="login-input login-size"
        />
        <button
            class="login-button login-size"
            onclick={() => onLogin(usernameInput, passwordInput)}>Login</button
        >
        <button onclick={onFlip} class="flip-button">Create account</button>
    {:else}
        <p>loading...</p>
    {/if}
</div>

<style>
</style>
