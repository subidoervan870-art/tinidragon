const message = `Hey… I’ve been thinking about whether I should send this or not, but I’d rather be honest than stay quiet.

\n\nI know we only met on Tuesday. I know that’s not a long time at all. But ever since that day, something about you has stayed with me in a way I didn’t expect. I’ve replayed our conversation in my head more times than I’d like to admit. The way you smiled, the way you looked at me when we talked, your energy — it all felt different. Not forced. Not random. Just natural.

\n\nIt’s rare for me to meet someone and feel that kind of connection so quickly. Usually it takes time for me to open up or even really notice someone like that. But with you, it just happened. And I can’t ignore that.

\n\nI don’t want to come off as crazy or like I’m rushing things. I know feelings take time to grow, and I respect that. I’m not saying I expect anything from you right now. I just want you to know that meeting you genuinely meant something to me. It wasn’t just another day or another conversation.

\n\nSince Tuesday, I’ve caught myself smiling for no reason, just because you crossed my mind. And that doesn’t happen often.

\n\nMaybe it’s too soon to call it love. Maybe it’s just the beginning of something. But whatever it is, it feels real to me. And I’d regret it if I didn’t at least tell you how much that moment mattered.

\n\nI’d really love to see you again. To talk more. To laugh more. To actually take the ti\n\nme to get to know you properly and see where this could go — without pressure, without rushing, just naturally.

\n\nIf you’re open to it, I’d like to take you out sometime soon. And if you’re not feeling the same way, I’ll respect that too. I just didn’t want to stay silent about something that feels this special.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}