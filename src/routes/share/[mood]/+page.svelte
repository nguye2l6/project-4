<script>
  import { prefilledResponses } from "$lib/prefilledResponses.js";

  export let data;

  const mood = data.mood;

  const moodMeta = {
    good: {
      label: "Good",
      emoji: "😊",
      helper: "It’s okay to feel good. You can still share what’s on your mind."
    },
    okay: {
      label: "Okay",
      emoji: "🙂",
      helper: "Sometimes okay is the best we can do, and that’s valid."
    },
    neutral: {
      label: "Neutral",
      emoji: "😐",
      helper: "You don’t have to have strong feelings to matter."
    },
    stressed: {
      label: "Stressed",
      emoji: "😟",
      helper: "Stress can feel heavy. Putting it into words can make it lighter."
    },
    low: {
      label: "Low",
      emoji: "😢",
      helper: "If you’re feeling low, you’re not the only one. You’re allowed to say it."
    }
  };

  const info = moodMeta[mood] ?? moodMeta.neutral;

  let message = "";
  let hasShared = false;

  // Start with prefilled “community” responses
  let responses = [...(prefilledResponses[mood] || [])];

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;

    // Add the user’s message at the top for this session
    responses = [trimmed, ...responses];
    hasShared = true;
    message = "";
  }
</script>

<section class="section">
  <a href="/" class="back-link">← Pick a different mood</a>

  <div class="mood-header">
    <div class="emoji">{info.emoji}</div>
    <div>
      <h2>{info.label}</h2>
      <p class="helper">{info.helper}</p>
    </div>
  </div>

  <form class="share-card" on:submit|preventDefault={handleSubmit}>
    <label for="message">
      Want to share what you’re feeling right now?
      <span class="optional">(1–3 sentences is plenty.)</span>
    </label>

    <textarea
      id="message"
      bind:value={message}
      rows="3"
      placeholder="For example: “I’m overwhelmed with school and I don’t want to bother anyone with it.”"
    />

    <button type="submit">Share &amp; see you’re not alone</button>

    {#if hasShared}
      <p class="after-share">
        Thank you for sharing. Your words matter. Scroll down to see how others are feeling too.
      </p>
    {/if}
  </form>

  <section class="feed">
    <h3>Others who feel {info.label.toLowerCase()}:</h3>
    <p class="feed-subtitle">
      These are anonymous experiences from people who chose the same mood.
    </p>

    {#if responses.length === 0}
      <p class="empty">No one has shared here yet. Your message might be the first.</p>
    {:else}
      <ul class="response-list">
        {#each responses as entry, i}
          <li class="response">
            <div class="avatar">{info.emoji}</div>
            <div class="bubble">
              <p>{entry}</p>
              <span class="tag">
                {#if hasShared && i === 0}
                  You (this session)
                {:else}
                  Someone else
                {/if}
              </span>
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </section>

  <p class="disclaimer">
    This is a prototype for a mental health–supportive interface. It doesn’t store real user accounts
    and is not a replacement for professional help.
  </p>
</section>

<style>
  .section {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .back-link {
    font-size: 0.9rem;
    text-decoration: none;
    color: #4b5563;
  }

  .back-link:hover {
    text-decoration: underline;
  }

  .mood-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .mood-header .emoji {
    font-size: 2.4rem;
  }

  .mood-header h2 {
    margin: 0;
    font-size: 1.4rem;
  }

  .helper {
    margin: 0.25rem 0 0;
    font-size: 0.9rem;
    color: #6b7280;
  }

  .share-card {
    background: white;
    border-radius: 14px;
    padding: 1rem 1.1rem;
    box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  label {
    font-size: 0.95rem;
    font-weight: 500;
  }

  .optional {
    display: block;
    font-weight: 400;
    font-size: 0.8rem;
    color: #6b7280;
    margin-top: 0.1rem;
  }

  textarea {
    width: 80%;
    padding: 0.6rem 0.7rem;
    border-radius: 12px;
    border: 1px solid #d1d5db;
    resize: vertical;
    font-family: inherit;
    font-size: 0.95rem;
    outline: none;
  }

  textarea:focus {
    border-color: #6366f1;
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
  }

  button {
    align-self: flex-start;
    padding: 0.55rem 1.1rem;
    border-radius: 999px;
    border: none;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 600;
    background: #4f46e5;
    color: white;
    box-shadow: 0 10px 20px rgba(79, 70, 229, 0.25);
    transition: transform 0.08s ease, box-shadow 0.08s ease, background 0.08s ease;
  }

  button:hover {
    transform: translateY(-1px);
    box-shadow: 0 14px 26px rgba(79, 70, 229, 0.35);
    background: #4338ca;
  }

  .after-share {
    margin: 0.2rem 0 0;
    font-size: 0.85rem;
    color: #6b7280;
  }

  .feed {
    background: #eef2ff;
    border-radius: 14px;
    padding: 1rem 1.1rem;
  }

  .feed h3 {
    margin: 0 0 0.3rem;
    font-size: 1.05rem;
  }

  .feed-subtitle {
    margin: 0 0 0.9rem;
    font-size: 0.85rem;
    color: #4b5563;
  }

  .empty {
    font-size: 0.9rem;
    color: #6b7280;
  }

  .response-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }

  .response {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .avatar {
    width: 36px;
    height: 36px;
    border-radius: 999px;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);
  }

  .bubble {
    background: white;
    border-radius: 12px;
    padding: 0.5rem 0.7rem;
    font-size: 0.9rem;
    box-shadow: 0 8px 18px rgba(15, 23, 42, 0.08);
  }

  .bubble p {
    margin: 0 0 0.3rem;
  }

  .tag {
    font-size: 0.75rem;
    color: #6b7280;
  }

  .disclaimer {
    font-size: 0.75rem;
    color: #9ca3af;
    text-align: center;
    margin-top: 0.5rem;
  }
</style>
