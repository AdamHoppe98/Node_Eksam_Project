<script>
    let { meal } = $props();
</script>


<article class="meal-card">
    <h4>{meal.strMeal}</h4>
    <img src={meal.strMealThumb} alt={meal.strMeal} />
</article>


<style>
    .meal-card {
        display: flex;
        flex-direction: column;
        background-color: #2c2c2c;
        border-radius: 1rem;
        overflow: hidden;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        cursor: pointer;
    }

    .meal-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
    }

    img {
        width: 100%;
        height: auto;
        aspect-ratio: 4 / 3;
        object-fit: cover;
        display: block;
    }

    h4 {
        order: 1;
        padding: 0.9rem 1rem 1.1rem;
        font-size: 1.05rem;
        font-weight: 600;
        color: #ffffff;
        line-height: 1.3;
    }

    .meal-card:hover h4 {
        color: #29e7cd;
    }
</style>
