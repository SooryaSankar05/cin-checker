# Claude Code: first chat


## Human

u have that claude mem ryt soo u can remember the convo in the future ry


## Assistant

Mostly yes, but claude-mem's setup isn't finished. It's waiting for you to make some choices here: http://localhost:37720/?setup=1

- **claude-mem:** it's installed and should save notes from our sessions automatically. This project has no memories yet, so this session is the first, and it starts feeding them back to me from your next session in this folder.
- **Built-in memory:** I also have a separate notes folder for this project. Say "remember X" and I'll save it there, and its index loads each session.

I won't remember every word. claude-mem keeps summaries and key observations, which I can search later. For anything important, tell me to remember it explicitly.

Don't paste API keys, PAM/ARCON or trading data in chat, since it could end up in the saved notes.

I didn't test whether claude-mem is actually recording right now. To check, finish the setup, then look for activity at http://localhost:37720.


## Human

soo before i give u a promt if i say u like 
remember it and then paste the promt u will remember it throughout the chat session


## Assistant

Yes. Within this chat I'll have it anyway, so just say "remember this" and paste the prompt, and I'll follow it for the whole session.

- **Very long chats:** older messages get summarized, so exact wording can get lost. When you say "remember this", I'll also save the prompt to a notes file so I can re-read it.
- **Future chats:** that file carries over to new sessions in this folder too. If you want it for this chat only, say "just for this session" and I won't save it.

Leave out any keys, PAM/ARCON or trading data. Go ahead and paste it.
