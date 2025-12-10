<script>
  const moods = [
    { id: "good", label: "Good", emoji: "😊", blurb: "I’m feeling light today." },
    { id: "okay", label: "Okay", emoji: "🙂", blurb: "It’s not great, not terrible." },
    { id: "neutral", label: "Neutral", emoji: "😐", blurb: "I’m just existing today." },
    { id: "stressed", label: "Stressed", emoji: "😟", blurb: "My mind feels heavy." },
    { id: "low", label: "Low", emoji: "😢", blurb: "I’m having a rough time." }
  ];
</script>

<section>
  <h2>How are you feeling right now?</h2>
  <p class="hint">
    Pick the mood that’s closest. You’ll be able to share a bit more and see how others feel too.
  </p>

  <div class="mood-grid">
    {#each moods as mood}
      <a class="mood-card" href={`/share/${mood.id}`}>
        <div class="emoji">{mood.emoji}</div>
        <div class="text">
          <div class="label">{mood.label}</div>
          <div class="blurb">{mood.blurb}</div>
        </div>
      </a>
    {/each}
  </div>
</section>

<style>
  h2 {
    margin: 0 0 0.5rem;
    font-size: 1.4rem;
  }

  .hint {
    margin: 0 0 1.5rem;
    font-size: 0.95rem;
    color: #6b7280;
  }

  .mood-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
  }

  .mood-card {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.9rem 1rem;
    border-radius: 12px;
    background: white;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05);
    text-decoration: none;
    color: inherit;
    transition: transform 0.08s ease, box-shadow 0.08s ease, background 0.08s ease;
  }

  .mood-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 26px rgba(15, 23, 42, 0.08);
    background: #eef4ff;
  }

  .emoji {
    font-size: 2rem;
  }

  .label {
    font-weight: 600;
  }

  .blurb {
    font-size: 0.85rem;
    color: #6b7280;
  }
</style>
