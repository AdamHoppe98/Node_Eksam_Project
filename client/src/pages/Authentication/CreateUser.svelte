<script>
    let { onFlip, onSignup, isLoading } = $props();
    let usernameInput = $state("");
    let passwordInput = $state("");
    let emailInput = $state("");
</script>

<div class="login-card">
    {#if !isLoading}
        <div class="welcome-message">
            <p class="text-center text-3xl font-bold">CREATE A USER</p>
        </div>
        <input
            placeholder="Username"
            bind:value={usernameInput}
            class="login-input login-size"
        />
        <input
            placeholder="Email"
            type="email"
            bind:value={emailInput}
            class="login-input login-size"
        />
        <input
            placeholder="Password"
            type="password"
            bind:value={passwordInput}
            class="login-input login-size"
        />

        <button
            class="login-button login-size"
            onclick={() => onSignup(usernameInput, passwordInput, emailInput)}
            >CreateUser</button
        >
        <button onclick={onFlip} class="flip-button">Back to login</button>
    {:else}
        <p>loading...</p>
    {/if}
</div>

<style>
</style>
