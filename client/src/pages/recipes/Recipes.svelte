<script>
    import MealCard from "../../components/Meals/MealCard.svelte";
    import SearchMeals from "../../components/Meals/SearchMeals.svelte";

    import { meals } from "../../stores/meals/mealsStore.js";

    let mealList = $state([]);

    async function handleSearchMeals(searchInput) {
        if (searchInput.trim() === "") return;
        mealList = (await meals.searchMeals(searchInput)).meals ?? [];
        console.log(mealList, "måltider");
    }
</script>

<div class="recipes-page">
    <h1>Recipes</h1>
    <SearchMeals onSearchMeals={handleSearchMeals} />

    <div class="meal-grid">
        {#each mealList as meal (meal.idMeal)}
            <MealCard {meal} />
        {:else}
            <p class="empty">Ingen retter fundet</p>
        {/each}
    </div>
</div>



<style>
    .recipes-page {
        max-width: 72rem;
        margin: 0 auto;
        padding: 2rem 1rem 4rem;
        color: #ffffff;
    }

    h1 {
        font-size: 2.5rem;
        font-weight: 700;
        text-align: center;
        margin-bottom: 0.5rem;
    }

    .meal-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
        gap: 1.5rem;
        margin-top: 2.5rem;
    }

    .empty {
        grid-column: 1 / -1;
        text-align: center;
        color: #9a9a9a;
        padding: 3rem 0;
    }
</style>
