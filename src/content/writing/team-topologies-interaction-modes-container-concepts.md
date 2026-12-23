---
title: "\"Collaboration\" is a container concept: making Team Topologies interaction modes specific"
section: "articles"
status: "Published"
publishDate: 2026-12-22
tags: ["Ubiquitous Language", "Behavioural Patterns", "Team Dynamics", "Organizational Change", "Cognitive Bias"]
authors: ["Evelyn van Kelle", "Kenny Baas-Schwegler"]
featuredImage: "./_assets/team-topologies-interaction-modes-container-concepts-featured.png"
focusKeyphrase: "Team Topologies interaction modes"
metaDescription: "Team Topologies interaction modes are container concepts. Learn to specify collaboration, X-as-a-Service and facilitating in results and behaviour."
---

When we model with teams how a change travels from idea to production, we start with the flow: where does work move, and where does it wait? Then the Team Topologies shapes go on top: which teams touch this flow, and how do they interact today? Ask a group how that went, and the summary is often three words: "a lot of undefined interactions."

That is a good outcome. The first of the nine Team Topologies principles is **focus on flow, not structure**, and most organisations do it the other way around. The first thing they present is the new team structure. "You are a stream-aligned team now." It is easy to stick a label on something or a team. We call it a kind of greenwashing. The structure was already there, it only got a new name. Team Topologies' own modeling guidance is explicit about this: modeling is not another way to draw an org chart, and it is not about labelling or categorising teams. It is a way to make the interactions between teams deliberate, looked at through two lenses: the cognitive load of the teams and the fast flow of value. The map is a snapshot to have that conversation over, not a target design.

What we keep noticing is that the same thing happens one level down. Drawing a shape between two teams and calling it "collaboration" is also a label. And that is where a social scientist and an architect start asking annoying questions.

## Three words everyone nods at

Team Topologies describes three ways teams could interact. Take the descriptions and team behaviours from the Team Topologies book (chapter 7) and mark every phrase that makes you think: yes, that is true, but what do we mean by it? And what would it mean in different contexts? There’s a lot to look into when doing that exercise. A few examples:

| Interaction mode | What the book describes | Team behaviour in the book | What it leaves open |
| --- | --- | --- | --- |
| **Collaboration** | Two teams work closely together for a defined period to discover new patterns, approaches and limitations. | "High interaction and mutual respect" | Does "closely" mean we sit together all day, or that we have a lot of meetings? How much interaction is high? What does respect look like to you, and to them? |
| **X-as-a-Service** | One team consumes something another team provides. Responsibilities are clear, and the service is as easy to consume as possible. | "Emphasize the user experience" | When is a responsibility clear, and to whom? What if the two teams see it differently? Easy for whom, and how would we notice? |
| **Facilitating** | One team helps another to learn or adopt new approaches for a defined period, so it becomes self-sufficient. | "Help and be helped" | What does helping look like here? What does being helped look like? When is a team self-sufficient? |

We call these **container concepts**: a concept everyone agrees on and no one agrees on the meaning of. Clear enough to nod at, vague enough to disagree about later. Ownership, autonomy and resistance are the classics. The interaction modes belong on the same list.

To be clear, the words are not the problem. The three modes are very useful. The risk is the false sense of alignment they create. Science calls this the **false consensus effect**: we overestimate how much others see things the way we do. We say "yes, we all roughly mean the same thing, check, next", and later it turns out we did not. "I expect this from you, because that is part of ownership." "No, I don't agree." That is where the conflict and frustration come from.

The Team Topologies book makes a promise here: when teams explicitly agree on interaction modes with each other, expectations on behaviour become clearer and trust between teams grows. We agree, with one condition. That only happens when agreeing includes working out what the mode means between these two teams. Agreeing on the word alone gets you the nod, not the clarity.

So a mode on the map is your starting point. It is never your end point. Collaboration means something different at every spot in your own model, and something different again in the model next to it.

## Behaviour is what you can see or hear

To make a container concept specific, we go to behaviour. And behaviour is itself a word we all think we understand. We use Skinner's definition: behaviour is what an organism does, or better, what another organism observes it doing. It is what you can see someone do or hear someone say.

A simple test. Imagine Evelyn turns to Kenny and says: "Kenny, take ownership." Can he do that, right now? Not really. So it is not a behaviour. Underneath "ownership" sit many different behaviours, and that is exactly what makes it hard to agree on.

Now try the team behaviours from the book. Imagine Evelyn says: "Kenny, show mutual respect." Can he do that, right now? For one team, respect means hearing early that an API will change. For the other, it means not being interrupted mid-sprint. The book calls these behaviours "styles", and that is a good word for them. A style gives you a direction. It does not yet tell you what we would see someone do.

The same goes for who is involved. "They" and "we" come up a lot in these conversations. Be as specific as you can about which role, which team and which person you mean.

## Result first, then behaviour

Taking ownership is not a goal in itself. It should lead to something. So before describing behaviour, ask: what should this result in?

For ownership, the answer could be: it is assigned somewhere, we can make agreements about when it gets delivered, and one team is responsible for getting it from idea to solution. Only then do you ask which behaviours are needed to get there. Watch out for the next container on the way. "We need to make clear agreements" sounds concrete, but "clear" is just as broad. Agreements about what, and do they relate to the result we want?

For an interaction mode that means two questions:

1. **What should this interaction result in**, at this specific spot in our model?

2. **Which behaviours help to achieve that result**, within the context of this interaction mode? These may differ per role, team or person.

Once a group does this, the result quickly stops being "ownership" or "better collaboration". We hear things like: the result must be that we can configure this cloud service ourselves. Or: the result is a working server we can continue with. We have seen a group write out twelve steps, with who is involved and what has to happen in each. That goes a lot further than "we need to align with each other".

Team Topologies offers a related tool, the **Team API**: a description of how to interact with a team, covering things like its code, documentation, ways of working, communication and what it is working on. It even asks questions that come close to behaviour, such as how the team responds to pull requests from others. The published Team API template goes a step further and lets a team list the teams it interacts with, including the interaction mode, the purpose and the duration. That is a good start, and the purpose comes close to what we call the result. But a Team API is written by one team. Whether the other team reads that purpose the same way, and what both need to do to get there, is still a conversation between those two teams.

So take the style from the book as your starting point, and ask both questions. It could look like this:

| Style in the book | What should it result in here? | What could we see or hear? |
| --- | --- | --- |
| **High interaction and mutual respect** | We know which team owns which part of the new API | Two developers, one from each team, pair on the API every Tuesday. When someone disagrees with a proposal, they say so in that session. |
| **Emphasize the user experience** | A team can configure the service without asking us | A platform engineer watches a developer from the other team set it up, and writes down where they get stuck. |
| **Help and be helped** | The team can run its own EventStorming | The enabling team facilitates the first session. A team member facilitates the second, and asks for feedback afterwards. |

These are examples, not guidelines to copy. Your teams will need other results, and so other behaviours.

## Start with the undefined ones

The undefined interactions are usually the most interesting ones on the map. Something is happening there. Apparently the teams need each other, because they do communicate. But how exactly, why, and what it should deliver is only implicitly clear.

The book already warns that not all communication and collaboration is good, and advises looking for unexpected communication between teams and addressing its cause. The Team Topologies modeling guidance fits this well: when in doubt, use an undefined interaction, and do the same for a collaboration that never ends, because collaboration should be short-lived and purposeful. From there you can ask whether an undefined interaction leans towards collaboration or towards X-as-a-Service, take the description as a guideline, and specify it for your own situation.

Take a team that keeps delivering an API specification first, to unblock another team. Kenny's question would be: are you setting up a collaboration every single time, only to end up at X-as-a-Service? Collaboration is expensive: you synchronise your backlogs and you lower your autonomy. Collaborating to discover a good boundary is fine. The book's warning is about keeping collaborative structures in place once discovery is over, which leads to wasted effort and misunderstandings. So the better question is why this interface never settles.

A question worth asking every time: if you showed what you just wrote down to the other teams involved, would they see it the same way?

## The current design gives you something

It is easy to look at a map full of handovers and conclude that it is not optimal and has to improve. But there is a reason it looks the way it does. We do things because they give us something. If the handovers gave us nothing, the model would have changed long ago.

A handover or a boundary also means: this is not in my scope, that sits with them. You can push work away. So everything about how the flow is designed, deliberately or not, has a function. We complain about it together, and at the same time we benefit from it.

That makes it a delicate conversation. The question is not only whether this is optimal. It is also: are the trade-offs bad enough to change it, or does the current way give us enough to keep it?

## Bring the pain forward

Once the map and the specified interactions are concrete, the conversation with your stakeholders or your client changes. Step one: do we agree on this map? If we do, and we all see that this spot should be X-as-a-Service, what does that mean and how are we going to set it up together? That is a very different conversation from "the collaboration needs to get better". Fine, but how, and what?

These conversations can be tiring. Evelyn has sat with groups that spent half a day arguing over the result of one single point on such a map, and everyone goes a bit mad. But once that is settled, the rest goes a lot faster. Kenny's version: bring the pain forward. It hurts less now than at the end of the flow.

And do it with the people in the flow. When an organisation tells us they want to reorganise and do the modeling with the management team, our answer is that we want to do it with the teams. They have the knowledge of how the work can best be done. A reorganisation is not a result either. It is a means, so the first question is again: what should it result in?

## Try it on your own map

1. **Model the flow as it is today.** Mark the handovers, and use "undefined" wherever you are not sure.

2. **Pick one or two interactions**, preferably the undefined or unclear ones.

3. **Specify the result** for that spot in the model, without container concepts.

4. **Specify the behaviours** that would help achieve it, and who shows them. Use the team behaviours in chapter 7 of the Team Topologies book as a starting point, and keep asking: could we see or hear this?

5. **Take it to the other team.** Do they recognise it?

6. **Name what the current way gives each side**, and decide together whether the trade-off is worth changing.

The four team types and three interaction modes give you a shared language. What the words mean between these two teams, at this spot in the flow, is still yours to work out together.

*Want to go deeper into container concepts, behaviour and resistance? Our book *[*Collaborative Software Design*](https://www.manning.com/books/collaborative-software-design)* covers this in detail.*
