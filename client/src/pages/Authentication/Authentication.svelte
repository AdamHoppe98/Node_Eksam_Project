<script>
    import CreateUser from "./CreateUser.svelte";
    import Login from "./Login.svelte";
    import { Toaster, toast } from "svelte-sonner";
    import { auth } from "../../stores/auth/authStore.js";
    import { user } from "../../stores/users/usersStore.js";
    import { navigate } from "svelte-routing";


    // if (response.ok){
    //     toast.success(`Account ${usernameInput} has been created`)
    // } else{
    //     toast.error(result.errorMessage)
    // }

    let flipped = $state(false);



    async function handleSignup(username = "", password = "", email = "") {
        if (
            username.trim() === "" ||
            password.trim() === "" ||
            email.trim() === ""
        ) {
            toast.error("One or more fields is empty");
            return;
        }

        const response = await auth.signup(username, password, email);
        if (response.data) {
            toast.success(`Account ${username} has been created`);
            user.set(response.data);
            const from = window.history.state?.from || "/";

            navigate(from, { replace: true });
            return;
        }
        toast.error(response.errorMessage);
        return;
    }
    //     function handleSubmit() {
    //     $user = { username, password };
    //     const from = ($location.state && $location.state.from) || "/";
    //     navigate(from, { replace: true });
    //   }

    async function handleLogin(username = "", password = "") {
        if (username.trim() === "" || password.trim() === "") {
            toast.error("One or more fields is empty");
            return;
        }

        const response = await auth.login(username, password);
        if (response.data) {
            toast.success(`Login succesful`);
            user.set(response.data);
            const from = window.history.state?.from || "/";

            navigate(from, { replace: true });
            return;
        }
        toast.error(response.errorMessage);
        return;
    }

    function handleOnFlip() {
        flipped = !flipped;
    }
</script>

<div class="login-page">
    <div class="flip-card">
        <div class="flip-card-inner" class:flipped>
            <div class="flip-card-front">
                <Login onFlip={handleOnFlip} onLogin={handleLogin} />
            </div>
            <div class="flip-card-back">
                <CreateUser onFlip={handleOnFlip} onSignup={handleSignup} />
            </div>
        </div>
    </div>
</div>

<style>
    .login-page {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 95vh;
    }

    .flip-card-inner {
        position: relative;
        width: 100%;
        height: 100%;
        text-align: center;
        transition: transform 0.8s;
        transform-style: preserve-3d;
    }

    .flip-card-inner.flipped {
        transform: rotateY(180deg);
    }
    .flip-card-front,
    .flip-card-back {
        position: absolute;
        width: 100%;
        height: 100%;
        -webkit-backface-visibility: hidden; /* Safari */
        backface-visibility: hidden;
    }

    .flip-card-back {
        transform: rotateY(180deg);
    }
    .flip-card {
        height: 25vw;
        width: 25vw;
        perspective: 1000px;
    }
</style>
