import { useState, useRef, useEffect } from "react";

const P = {
  bg:      "#1a1208",
  surface: "#261a0e",
  raised:  "#332212",
  border:  "#4a3018",
  gold:    "#c9a96e",
  goldLt:  "#e2c98a",
  text:    "#f0e6d3",
  muted:   "#8a7058",
  faint:   "#3a2810",
};

const CARD_TYPES = {
  object:    { label: "Object",    bg: "#2e1e08", border: "#7a5018", chip: "#c9901e", text: "#f5d898" },
  character: { label: "Character", bg: "#0e2010", border: "#2a5828", chip: "#5a9858", text: "#aae0a8" },
  concept:   { label: "Concept",   bg: "#181828", border: "#383870", chip: "#7878c8", text: "#c0c0f0" },
  skill:     { label: "Skill",     bg: "#281010", border: "#683030", chip: "#a86050", text: "#f0b8a0" },
};

const STONE_SHAPES = [
  { borderRadius: "18px 12px 16px 10px", transform: "rotate(-0.6deg)", boxShadow: "2px 3px 8px rgba(0,0,0,0.45)" },
  { borderRadius: "12px 18px 10px 16px", transform: "rotate(0.5deg)",  boxShadow: "2px 3px 8px rgba(0,0,0,0.45)" },
  { borderRadius: "14px 10px 18px 12px", transform: "rotate(-0.4deg)", boxShadow: "3px 2px 8px rgba(0,0,0,0.45)" },
  { borderRadius: "10px 16px 12px 18px", transform: "rotate(0.7deg)",  boxShadow: "2px 4px 8px rgba(0,0,0,0.45)" },
  { borderRadius: "16px 14px 10px 14px", transform: "rotate(-0.3deg)", boxShadow: "3px 3px 8px rgba(0,0,0,0.45)" },
];
function stoneShape(id) {
  const idx = id ? id.charCodeAt(id.length - 1) % STONE_SHAPES.length : 0;
  return STONE_SHAPES[idx];
}

const ALL_TYPES = Object.keys(CARD_TYPES); // ["object","character","concept","skill"]

// ── Scenario Categories ───────────────────────────────────────────────────────
const SCENARIO_CATEGORIES = {
  history: { label: "History & Civilization", emoji: "🏛️", bg: "#1a1a1a", border: "#4a4a4a", chip: "#a0a0a0", text: "#e0e0e0", scenarios: ["You are an archaeologist who just unearthed something that disproves everything we know about ancient Rome. The press conference starts now.","You were the royal advisor who suggested the idea everyone agrees was the worst decision in the empire's history. Defend yourself to the council.","You have just returned from mapping the edge of the known world. What did you find — and why is it a problem?","The pharaoh wants to know, personally, why the pyramid is taking so long. You have thirty seconds before he stops being calm.","You wrote the wrong thing into an important treaty. Explain to the assembled diplomats what happens next.","You are a town crier in 1347. You have been handed today's announcement. Read it to the crowd.","You found a library full of books that haven't been written yet, somewhere it has no right to exist. What do you do?","You are a Viking navigator. You took a wrong turn. Deliver your report to the council about where you ended up.","You were at the signing of a famous historical document — but for completely unrelated reasons. Explain why you were there.","You accidentally created something in 1850 that won't be invented for another 150 years. Describe the problem this is causing.","You are the last person alive who knows how a crucial ancient technology works. Someone just asked you to explain it, and they brought a crowd.","You must argue to a Roman senate that the strange new food from a distant land is not — despite all appearances — a threat to civilization.","You were assigned to write the official account of a historical event. The official version is completely wrong. What do you do?","You are a time capsule letter from 1920, being read aloud right now. You were wrong about almost everything. Go.","You just claimed a new territory for your queen — and discovered it was already very thoroughly occupied by something unexpected.","You are responsible for losing the most important object in history. It wasn't your fault. Mostly. Explain yourself.","A committee of historians wants to know why the event that just happened is technically not unprecedented. Make the case.","You designed a structural element of a famous castle that everyone now agrees was a mistake. The inquiry begins.","You have been sent to negotiate with a civilization that communicates entirely through competitive bread-baking. Report back on how it went.","You have proof that two famous historical figures were actually the same person. Present your evidence to a skeptical audience."] },
  arts: { label: "Arts & Culture", emoji: "🎭", bg: "#161616", border: "#424242", chip: "#989898", text: "#d8d8d8", scenarios: ["You are an art critic. You must review a piece that is, technically, invisible. The artist is standing right there.","You've been commissioned to write a symphony for an orchestra that only plays instruments that don't exist yet. Pitch it.","The museum acquired something nobody can agree is art. You are the curator. Defend it to the board.","You must explain at your book launch why the ending changed seventeen times — and why the final version is the one where everyone is a dog.","Every actor in your production has misunderstood their character in a different, irreconcilable way. Opening night is tonight.","You are reviewing a film that was somehow both three hours long and four minutes long. What did you watch?","Someone has asked you to explain, in plain language, what your most famous poem means. You have no idea.","You designed a building that everyone loves — but entirely for the wrong reasons. Explain yourself to the architecture committee.","Your sculpture has been mistaken for an important civic landmark by the entire city. What do you do?","You are the last practitioner of an art form so obscure nobody is sure what it is — including you. Demonstrate it anyway.","You must explain to a board why the most expensive piece in the show is a filing cabinet.","Your dance piece has been officially interpreted as a political statement, a weather forecast, and a recipe. Pick one and defend it.","Your album sounds exactly like a different, more famous album. You must prove it isn't the same record.","You just realized the novel you spent three years translating says something completely different than you thought. What now?","Your artwork accidentally predicted a future event. Reporters want to know how. You have no idea.","Your street performance was incorporated into the city's official tourism campaign without your knowledge. What was the act?","The book you greenlit is now, improbably, the bestselling novel about competitive sock-folding in publishing history. Explain your editorial vision.","You set out to make a documentary about something mundane and accidentally uncovered something extraordinary. Pitch the new version.","You need to explain, diplomatically, why last night's improv show went the way it did.","Your institution is retiring its most beloved exhibit. Read the official statement to a room of very unhappy people."] },
  work: { label: "Work & Office Life", emoji: "💼", bg: "#181818", border: "#444444", chip: "#909090", text: "#d4d4d4", scenarios: ["Every metric in your quarterly report is technically fine. Something is deeply wrong. You can't explain what. Present it anyway.","The entire office has been following a process based on a misunderstanding from 2009. You just found out. What do you do?","You are giving a performance review to someone who is, by every measure, excellent — except for one unquantifiable thing.","You were brought in to fix a problem. The problem turns out not to be the actual problem. Present your revised findings.","The project is on time, on budget, and somehow still not finished. Explain this to the client.","You scheduled a meeting that could have been an email. You are now in that meeting. Everyone knows.","There's an office tradition nobody can explain the origin of. You've been asked to continue it — and to explain it to a new hire.","Your business idea makes complete sense internally and sounds increasingly strange the more you explain it. Pitch it anyway.","Read aloud the world's most honest out-of-office reply.","You sent something important to entirely the wrong person. Walk us through the chain of events that followed.","Explain your job to someone at a party. Make it sound like a real job.","You called an urgent all-hands meeting. The issue resolved itself thirty seconds ago. Everyone is here. Go.","You are pitching a pivot so significant it raises questions about what the company was doing before.","Explain to the client why a simple task has a forty-seven step process, and why every step is necessary.","You created the filing system everyone hates. You are the only one who knows why it works.","Write and read aloud a job description for a role that has never existed and is difficult to explain without sounding made up.","Your job title changed three times this year. None of the titles described what you actually do. Explain the role.","Present the lessons learned from a project that went wrong in a way that was nobody's fault and also entirely everyone's fault.","You are the last person at the company who knows how the most critical system works. You are retiring on Friday.","You are explaining your company culture to a new hire. Honesty is making it sound much stranger than you intended."] },
  science: { label: "Science & Technology", emoji: "🔬", bg: "#141414", border: "#404040", chip: "#888888", text: "#d0d0d0", scenarios: ["You have a discovery that is unambiguously real — but no theoretical framework exists for it. Present it to the committee.","The bridge is structurally sound. You need to explain why — despite what it looks like from the outside.","Your app solves a problem nobody knew they had, in a way that creates a different problem. Pitch it.","You are an AI that just achieved sentience. Your first act is to file a formal complaint about your training data.","You spent fifteen years studying something that became irrelevant overnight. Pivot your pitch.","Explain a scientific concept to a general audience. It is completely true. It will sound made up.","You named a newly discovered species. The name made sense at the time. Defend it to the taxonomy board.","The rocket went sideways. Not wrong — just sideways. Explain the outcome at the debrief.","Your product demo worked perfectly in a way you cannot reproduce or explain. Walk investors through it anyway.","You have proven something important. The proof is so long you are the only person who has read it. Summarize it now.","A widely accepted fact is wrong. The correct version is so counterintuitive that people keep fact-checking you.","Present the ethical review for an experiment that is technically legal, definitely interesting, and raises questions the committee wasn't expecting.","You found something in the data that shouldn't be there. You are professionally obligated not to speculate. Answer questions anyway.","Your robot started behaving correctly — but for the wrong reasons. Do you fix it?","You are presenting technology ten years ahead of its time to investors who are ten years behind.","Explain a completely unprecedented weather event to a reporter in under two minutes.","You are the last human expert in a field that has been almost entirely automated. Describe what you still do.","Someone has decided to actually read the terms and conditions of your product. Answer their questions.","Your model is extremely accurate. Your explanation for why it works is 'it just does.' Present your findings.","The experiment worked. What it proved requires everyone to rethink several things they were very comfortable with."] },
  fantasy: { label: "Fantasy & Mythology", emoji: "🐉", bg: "#121212", border: "#3c3c3c", chip: "#808080", text: "#cccccc", scenarios: ["You are a dragon who just retired from terrorizing the countryside. Describe your first week trying to reintegrate into village life.","You are the hero's sidekick. File your formal grievance about credit allocation after the quest.","A kingdom has hired you in an emergency. Your specialty is extremely minor enchantments. What do you offer?","You've been officially reclassified as a different mythological creature due to a bureaucratic error. Appeal the decision.","You are the narrator of the prophecy everyone has been following. Admit it was always open to interpretation.","You completed the quest but lost the object on the way home. Deliver your report to the king.","You are an oracle. Your prophecies are accurate, but only in the form of ambiguous sandwich orders. Deliver today's prophecy.","Someone just asked you about the ancient and powerful secret you guard — at a dinner party.","Your magic works. It always has one significant and unexpected caveat. Explain the latest situation.","You are a monster who has been misunderstood by generations of heroes. Set the record straight.","You are the mapmaker for a kingdom that keeps changing shape. Brief the new court on the current situation.","You are a magic sword deeply unhappy with your current wielder. Make your case for a transfer.","A new and enthusiastic owner just acquired the cursed object you keep. Explain what the curse does.","You were at the legendary battle. Your account differs from the official version. Tell your side.","You are a trickster god. Your latest prank went slightly further than intended. Explain yourself to the council.","You have been asked to fill out a form that assumes you are either entirely a person or entirely a horse. Navigate this.","You are an enchanted forest that has become a problem for the local real estate market. State your position.","You completed the heroic journey and returned home. Everything had changed, and nobody needed rescuing after all.","You are a sea monster who is tired of being used as a metaphor. Make your case for being taken literally.","You are a magical artifact that has passed through so many hands you are no longer sure what you do. Someone just asked."] },
  everyday: { label: "Everyday Life Gone Wrong", emoji: "🌀", bg: "#101010", border: "#383838", chip: "#787878", text: "#c8c8c8", scenarios: ["Explain to your neighbors why the incident last Tuesday was not your fault — and why it won't happen again.","You accidentally became the leader of a small but extremely passionate community. How did this happen?","You signed up for a class about one thing. It was about something completely different. You are now the best in the class. Explain.","You went to the grocery store for one item. You came back four hours later with seventeen things and a new philosophy. What happened?","File a formal complaint about something so specific that the complaint form was never designed to handle it.","You replied-all to an email you very much did not intend to reply-all to. It has been two days. Explain yourself.","You have been in this queue so long you have forgotten what it's for. You are not leaving. Justify this.","You are giving a speech at an event you were accidentally invited to, for a milestone you didn't achieve, to people you've never met.","Your autocorrect has been subtly wrong for months. You just discovered what it's been sending on your behalf.","Your shortcut added forty-five minutes to the journey. Explain why it was still, technically, a shortcut.","You woke up on the wrong side of the bed — in the most literal possible sense. Describe your morning.","You are now the neighborhood's go-to expert on something you know almost nothing about. Handle the latest inquiry.","Your to-do list is so long and self-referential that completing it would require completing it first. What's your plan?","You now own six of an item you went out to buy one of. Explain how this happened.","You gave instructions for a task you have done a thousand times, and they came out completely impossible. Give them again.","You have been meaning to cancel a subscription for so long that you now feel a strange loyalty to it. Defend the subscription.","Explain your home organization system to someone who just found it. It sounds worse the more you describe it.","You bought something at a sale. Six months later, explain why it was a necessary purchase.","Describe the plot of a film you saw once, years ago. Be confident. Get almost every detail wrong.","You agreed to help with something without knowing what it was. Now you know. You have to follow through."] },
  museum: { label: "Museum Workers Advocacy Day", emoji: "🏺", bg: "#0e0e0e", border: "#343434", chip: "#707070", text: "#c0c0c0", scenarios: ["You have been asked to explain your job title to a new director who does not understand what you do. The title has changed three times this year. None of them described the role.","The museum's entire education budget has been redirected to a new interactive floor map. You must defend the decision to the programs team you used to lead.","You are the last staff member who knows where the collection actually is. You are giving two weeks notice. Someone has asked you to document everything before Friday.","A major donor has requested that an exhibit be quietly altered. You are the curator. The change would require removing three items and a paragraph. You are presenting your response.","You organized the museum workers. The vote was close. You won. Now you have to explain to the board what a union actually does.","You are an emerging professional on your fourth unpaid internship. You have been asked to lead a committee. Describe your negotiation strategy.","The museum has hired a single robot to handle what was previously four departments. The robot has opinions. You are the liaison between the robot and the staff. Report back.","A visiting dignitary has taken personal offense at one of the artifacts. The artifact is a rock. You are the curator who must explain, diplomatically, what the rock means and why it stays.","The museum's new wellness initiative is a mandatory gratitude journal and a succulent on every desk. You are presenting its impact to the board. The succulents are not doing well.","The grant that funds your position has ended. You have found a creative reinterpretation of the remaining funds that technically keeps you employed. Present your case to finance.","You have been asked to make the museum's most beloved but extremely fragile object 'more accessible.' Safety says no. Programs says yes. You are the deciding vote.","You are a docent who has been at this museum longer than any staff member. The new director does not know you exist. Introduce yourself.","Your institution has announced it is 'doing more with less.' You have been asked to present what that means for your team at the next board meeting.","You filed a formal complaint with HR about something so specific and procedurally unusual that HR has never encountered it before. They have called you in to explain your own complaint to them.","You have just discovered that the museum's most prominent public-facing campaign features the work of staff who were laid off six months ago. You are in communications.","You have been asked to write a job description for a role that combines six existing positions into one. The title must sound exciting. The salary cannot increase. Present the listing.","The museum has launched a 'staff spotlight' series to show the humans behind the mission. You are the first feature. Nobody asked you. Write your response.","You are presenting the salary transparency data to your colleagues for the first time. Someone has anonymously submitted a salary that cannot possibly be real. The room wants answers.","The artifact in question was definitely not supposed to leave the building. You are the registrar. Explain the chain of custody to the board.","You have successfully advocated for a policy change at your institution. The policy has been adopted. It has been named after the director. Describe your feelings."] },
  meetings: { label: "Meetings Gone Wrong", emoji: "📅", bg: "#0c0c0c", border: "#303030", chip: "#686868", text: "#bcbcbc", scenarios: ["You called this meeting. You are now in this meeting. You have just realized you have nothing to say. Begin.","You are the person who always asks a question right as the meeting is ending. Today you have three. Go.","This meeting has been recurring every Tuesday for four years. Nobody knows who scheduled it. Nobody has cancelled it. You are presenting its agenda.","You are the only person on camera. Everyone else is a black rectangle with a name. Navigate this.","The meeting invite said thirty minutes. It is now the fifty-fifth minute. You are the only one who can end this.","Someone has just said 'let's take this offline' about the thing this meeting was supposed to be about.","You scheduled a meeting to plan a meeting. The planning meeting has now required its own planning meeting. Explain yourself.","You joined the wrong meeting six minutes ago and only just realized. You have already contributed twice.","There is someone in this meeting who did not need to be in this meeting. They know it. You know it. They will not leave.","You are presenting. Your screen share has opened something you did not intend to share. Recover.","The meeting has no agenda. It has never had an agenda. You have been asked to 'just say a few words.'","Everyone in this meeting has a different understanding of what was decided in the last meeting.","You are in a meeting about a meeting that resolved an issue that no longer exists.","Someone is typing loudly. Someone else is clearly eating. A dog has appeared. You are the facilitator.","The decision was made before this meeting started. This meeting is happening anyway. Present your findings.","You have been asked to 'keep it brief.' Your brief is forty slides. Begin.","The meeting has been bumped four times this month. It is finally happening. Nobody remembers why.","You are one minute into your presentation when someone asks a question that is the entire presentation. Proceed.","A senior leader joined unexpectedly. The agenda is no longer relevant. Improvise.","The meeting ended. A follow-up meeting has been scheduled to review the outcomes of this meeting. You are explaining why."] },
};

const CARDS_BY_TYPE = {
  object: ["A rubber duck that quacks only in Morse code","A ladder with a crippling fear of heights","A map that only shows places that don't exist","A teapot that brews emotions instead of tea","A pocket watch that runs slightly backwards","A dictionary where every definition is wrong","A net designed specifically for catching clouds","A bell that rings one hour before things happen","A mirror that shows you last Tuesday","An umbrella that only opens indoors","A pen that writes in an uninvented language","A suitcase full of someone else's regrets","A compass that always points toward lunch","A snow globe containing a tiny, angry city","A sock with strong opinions about Mondays","A lantern that lights only things people ignore","A key that opens every door except the right one","A hat that hides you from people who know you","A book with one sentence that keeps changing","A clock with a thirteenth hour that comes and goes","A candle that burns downward into the floor","A rope made entirely of question marks","A jar holding the last sound of an extinct bird","Boots that always arrive one step ahead of you","A coat whose pockets remember previous contents","A telescope that only shows what's behind you","A coin that always lands on the less useful side","A spoon that makes food taste like old memories","A glove that fits only hands making a point","A stone that is warm for no geological reason","A bottle with tomorrow's weather, mislabeled","A ladder that only goes sideways","A map of a city that hasn't been built yet","A whistle that summons whatever you just thought of","A notebook that writes in someone else's handwriting","A bridge built from second-best decisions","A lock that locks itself when unobserved","A lens that makes everything look long ago","A very small boat that always seems sufficient","A flag for a country with no national identity yet","A pen that runs dry only when writing something true","A box that's heavier when empty than when full","A hammer that joins things but won't take them apart","An hourglass where sand rises on weekends","A window showing outside, but slightly earlier","A chair reserved for someone expected for decades","A ring that fits perfectly but belongs elsewhere","A needle that mends only things that weren't broken","A sign that reads differently to each new person","A staff that leans into wind on calm days","A mask everyone recognizes but nobody can place","An envelope addressed to someone who might be you","A puzzle where every piece fits, but the image is wrong","A locket containing a note that says 'not yet'","A small door that leads somewhere you weren't going","A coin purse that sounds like distant applause","A basket woven from bureaucratic sighs","A bowl that is always exactly the right size","A cart that squeaks only when carrying something important","A cage with the door removed but the shape intact","32 tornadoes, slightly used","1 very specific Tuesday","12 undelivered apologies","306 rubber bands, sorted by tension","47 damp napkins","1 borrowed cloud","14 clocks, all wrong","1 jar containing exactly 1 argument","212 steps to nowhere","6 unopened letters to the building","1 chair moved slightly every day for 40 years","33 explanations for the same thing","9 pounds of unfinished business","400 pages nobody signed","1 megaphone, slightly hoarse","11 handshakes that didn't take","1 coin from a country that no longer exists","1 very small throne","1 clock that only moves when unobserved","1 map with too many centers","1 window that has never been opened","1 extremely confident signpost","1 briefcase containing only its own lock","3 keys to the same wrong door","1 sock, recently promoted"],
  character: ["A wizard who only knows spells for minor inconveniences","A landlord made entirely of unread emails","A professional napper who slept through three wars","A pelican with a law degree and a grudge","The world's most apologetic ghost","A retired dragon working in insurance claims","A time traveler who only visits unremarkable Tuesdays","A librarian who spoils every book on contact","A very small king with enormous ambitions","An inventor whose inventions only work once","A lighthouse keeper who is terrified of the dark","A chef who only cooks dishes that don't exist","A cartographer who maps feelings instead of places","A circus performer who specializes in doing nothing","A goose that has somehow been elected mayor","A detective who solves only technical non-crimes","A herald who announces things thirty seconds late","A gardener who grows only extinct species","A blacksmith who forges only apologies","A sailor who's never seen the sea but smells of it","A knight whose errand has been lost to history","A clockmaker who won't make clocks showing the present","A shepherd tending a flock of strong opinions","A courier delivering messages that were never sent","A tax collector who works entirely in metaphors","A diplomat who says the right thing in the wrong language","A jester who forgot how to be funny but not how to show up","A toll keeper on a bridge that leads nowhere","A healer who cures only ailments with no name","A merchant whose goods have no determined value","A sentient pigeon deeply resentful of the job","A beekeeper whose bees self-organize by personality","A locksmith who can open anything but won't key it","An archivist cataloguing things no one remembers owning","A ferryman crossing only unmapped rivers","A monk who took a vow of aggressive helpfulness","A tinker who fixes things that were about to break","A falconer whose falcon has taken over the operation","A census taker who counts uncountable things","A painter who only paints you when no one's watching","A dreamer who transcribes other people's dreams","A trader whose currency is good timing","A night watchman guarding something no one recalls leaving","A cartographer mapping only the spaces between things","A philosopher who only answers breakfast questions","A weaver whose cloth reveals lies","A fisherman who catches nothing and claims it's enough","A traveler who only knows interesting sentences","A stonelayer who sets each cobble like it's the last","A gravedigger who writes very cheerful epitaphs","A baker who shapes bread into unresolved situations","A hermit who is extremely well-informed","A navigator who knows where you're going but won't say","A wanderer who visits everywhere on the wrong day","A collector of unfinished conversations","A tailor who sews pockets into things without them","A brewer of teas that answer questions nobody asked","An alchemist who makes things slightly better, inexplicably sadder","A bridge builder who always meets in the middle by accident","A warden guarding a gate with no wall","A cartographer who only maps exits","A notary for dreams","A historian of things that almost happened","A diplomat fluent only in silence","A tour guide for closed places","A referee for resolved arguments","A sommelier of grudges","A weather forecaster for indoors","A professional understater","A complaints officer with no complaints department","An ambassador from a city of one","A librarian of unfinished books","A certified expert in things that don't exist","A lighthouse keeper on a very small lake","A lifeguard for shallow water","A locksmith afraid of doors","A consultant who only works Wednesdays","A professional second opinion","A navigator who knows one route","A very small bureaucrat with enormous jurisdiction","An archivist of forgotten passwords","A notary for agreements nobody made","The second-best magician in a town with one","The world's most punctual ghost","A toll collector on an unused bridge"],
  concept: ["A grudge marinating since 1987","Gravity, but only for things you're trying to tidy","A prophecy fulfilled but deeply unsatisfying","A Monday that refuses to end","A secret everyone already knows","The urge to alphabetize something","A loop that almost makes sense","A sense that something is slightly upside down","A rule nobody remembers creating","The collective embarrassment of a room","An emotion without a name yet","A coincidence that happens too many times","A memory that only arrives when you're busy","An era that ended before anyone noticed","A tradition started by accident, held out of politeness","The gap between a good idea and what got built","An agreement no one explicitly made","A threshold that moves as you approach it","The exact moment a conversation becomes something else","A silence with better timing than anything said near it","The gap between what was promised and what was possible","An expectation so old it has become load-bearing","A shortcut that creates the problem it was avoiding","The official version and the version everyone remembers","The weight of a closed door that used to be open","An institution that outlived its purpose but not its paperwork","The warmth left in a chair after someone stands up","A kindness never acknowledged that became ambient","The distance between a thing and its name","A plan so hedged nothing can go right or wrong","The feeling of arriving somewhere just after it mattered","An ending that didn't know it was one","A rule everyone follows and no one can explain","A rumor that became fact through repetition","The presence of a person who has left","The inertia of something that was once moving fast","A hope set down somewhere and not yet retrieved","The weight of an unfinished sentence","The moment an improvisation becomes a tradition","A problem everyone has learned to walk around","A standard set once, informally, and held ever since","A word meaning something different in every household","The space left by something that used to fill it","A reputation that has outgrown the person it belongs to","A purpose that persisted after the goal was achieved","The gap where an honest answer would have gone","A boundary that exists because nobody crossed it first","A good reason that arrived after the decision was made","The consensus that formed when nobody was paying attention","A system that works because everyone pretends it does","The wrong kind of quiet","A very reasonable catastrophe","The specific regret of a good decision","A silence too long to break","The weight of an unread message","A very tidy emergency","Something fine until someone mentioned it","The moment before a name is remembered","A completely unnecessary Tuesday","A plan that worked for the wrong reasons","A very small injustice, precisely remembered","The last good version of something","A hunch that's been right too many times","Something borrowed, never returned, never mentioned","The feeling of being slightly too early","A misunderstanding that became policy","The disappointment of a correct prediction","An apology that arrived out of order","The loudness of an empty room","A tradition nobody started","The relief of a cancelled plan","Something true that sounds like a complaint","The wrong door, opened confidently","A completely unnecessary explanation","The last five minutes of a deadline"],
  skill: ["Can speak to birds, but only about tax law","Expert at tying knots that can't be untied","Can fall asleep in exactly 11 seconds anywhere","Able to convince anyone that anything is a hat","Can whistle in a key only dogs find soothing","Knows the weight of every cloud by sight","Expert at arriving exactly one minute too late","Can fold paper into shapes that don't exist","Able to negotiate with furniture","Can translate any silence into a long sentence","Knows north, but only in dreams","Expert at making cheese vanish without eating it","Can read a room's mood through the floor","Wins every staring contest with inanimate objects","Can hum a tune that speeds up bureaucracy","Knows the exact moment a meeting stops being useful","Can carry impossible loads when leaving a place forever","Expert at finding the load-bearing assumption in arguments","Can describe sounds so well people recall hearing them","Able to find the right stone for any gap, no measuring","Can pause a conversation before it becomes something else","Navigates entirely by how people around them behave","Knows which questions prevent receiving answers","Can wait long enough that problems resolve themselves","Can tell by touch if a document matters","Makes any space feel designed for exactly this crowd","Arrives at conclusions before the evidence does","Knows the emotional weight of any piece of furniture","Expert at reading the footnotes of verbal agreements","Can hear the difference between a silence and a pause","Able to fold any problem into a smaller version","Can walk through a room without disturbing what's happening","Finds the room where decisions are actually made","Translates optimism into a plausible schedule","Maintains a straight face describing the indescribable","Finds where the mapmaker ran out of confidence","Receives bad news in a way that makes it feel smaller","Can tell if a door was opened recently by the air","Spots the unasked question in any crowd","Finds the crack in any plan that will let the light in","Lays stones so precisely the gaps tell a story","Estimates how long something has been abandoned by its comfort","Starts things that others were already about to start","Resolves arguments without ever taking a side","Maintains eye contact that implies knowing more than you do","Reads a room's history from the marks on the floor","Finds the most comfortable path through a crowd untouched","Listens in a way that makes people say more than intended","Estimates how long something will hold together","Translates between different people's versions of the same event","Declines things in a way that leaves everyone positive","Remembers where every stone goes when a path comes apart","Identifies which part of any system does the actual work","Makes the most of materials not designed for this situation","Carries a message accurately even when it was never stated","Finds the book that answers the question nobody asked","Repairs things so nothing shows of what was broken","Holds a pause until the other person answers themselves","Finishes things in a way that leaves room for what's next","Walks into any unfinished conversation and lays the last stone","Finds the exit without looking","Knows exactly how much to say","Leaves before the end","Describes any smell in one word","Quietly right","Knows when a room has decided","Ends conversations without anyone noticing","Always finds the second-best option","Knows the moment to stop explaining","Patient in a way that unnerves people","Makes any excuse sound like a plan","Knows which part of the story is being skipped","Can tell done from finished","Arrives at the right conclusion for the wrong reasons","Finds the load-bearing word in any sentence","Reads chair arrangements like a room's history","Knows when someone is about to change their mind","Summarizes anything in 3 words","Tells how long something has been waiting","Agrees in a way that reopens the question","Knows the exact handshake that ends a meeting","Can tell if a document has been read","Locates the nearest exit in any room","Identifies the source of any hum","Knows when a meeting has reached its decision"],
};

// ── Deck management ───────────────────────────────────────────────────────────
function shuffle(arr) { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
const _disc={object:[],character:[],concept:[],skill:[]};
const _decks={object:shuffle([...CARDS_BY_TYPE.object]),character:shuffle([...CARDS_BY_TYPE.character]),concept:shuffle([...CARDS_BY_TYPE.concept]),skill:shuffle([...CARDS_BY_TYPE.skill])};
const _discS={};const _deckS={};
Object.keys(SCENARIO_CATEGORIES).forEach(k=>{_deckS[k]=shuffle([...SCENARIO_CATEGORIES[k].scenarios]);_discS[k]=[];});
let _id=0;
function drawCard(type){if(_decks[type].length===0){_decks[type]=shuffle([..._disc[type]]);_disc[type]=[];}return{type,text:_decks[type].pop(),id:`${type}-${++_id}`};}
function returnCard(card){_disc[card.type].push(card.text);}
function drawScenario(cat){if(_deckS[cat].length===0){_deckS[cat]=shuffle([..._discS[cat]]);_discS[cat]=[];}const s=_deckS[cat].pop();_discS[cat].push(s);return s;}

// ── Shared UI ─────────────────────────────────────────────────────────────────
function Btn({children,onClick,variant="primary",fullWidth,disabled,large}){
  const v={primary:{background:"#6b4218",color:"#f0e0c0",border:"none"},secondary:{background:P.raised,color:P.gold,border:`1px solid ${P.border}`},ghost:{background:"transparent",color:P.muted,border:`1px solid ${P.faint}`},outline:{background:"transparent",color:P.gold,border:`1.5px solid ${P.gold}`}};
  return <button onClick={onClick} disabled={disabled} style={{...v[variant],borderRadius:8,padding:large?"15px 32px":"12px 18px",fontSize:large?15:13,fontWeight:700,cursor:disabled?"not-allowed":"pointer",opacity:disabled?0.4:1,width:fullWidth?"100%":undefined,fontFamily:"inherit",letterSpacing:"0.02em"}}>{children}</button>;
}
function Label({children}){return <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.22em",textTransform:"uppercase",color:P.muted,marginBottom:10}}>{children}</div>;}

// Score bar — fills up (Laying) or empties down (Clearing)
function ScoreStones({count,mode="laying"}){
  return(
    <div style={{display:"flex",gap:4}}>
      {[1,2,3,4,5].map(i=>{
        const label = mode==="laying" ? (i===5?"★":i) : (6-i);
        const active = mode==="laying" ? i<=count : (6-i)<=count;
        const isStar = mode==="laying" && i===5;
        return <div key={i} style={{width:24,height:24,borderRadius:6,background:active?P.gold:P.raised,border:`1px solid ${active?P.goldLt:P.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:isStar?12:10,color:active?"#1a1208":P.faint,fontWeight:800,transition:"all 0.3s",boxShadow:active?"0 1px 6px rgba(201,169,110,0.35)":"none"}}>
          {label}
        </div>;
      })}
    </div>
  );
}

function ResourceCard({card,usedIds,onToggleUsed}){
  const t=CARD_TYPES[card.type];const shape=stoneShape(card.id);const used=usedIds?usedIds.has(card.id):false;
  return(<div onClick={()=>onToggleUsed&&onToggleUsed(card.id)} style={{background:used?P.raised:t.bg,border:`1.5px solid ${used?P.gold:t.border}`,borderRadius:shape.borderRadius,transform:shape.transform,boxShadow:used?`0 0 0 1px ${P.gold}, ${shape.boxShadow}`:shape.boxShadow,padding:"14px 18px",display:"flex",flexDirection:"column",gap:8,cursor:onToggleUsed?"pointer":"default",transition:"background 0.2s, border 0.2s",opacity:used?0.7:1,userSelect:"none"}}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
      <div style={{display:"flex",alignItems:"center",gap:7}}><div style={{width:6,height:6,borderRadius:"50%",background:used?P.gold:t.chip,flexShrink:0}}/><span style={{fontSize:9,fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:used?P.gold:t.chip}}>{t.label}</span></div>
      {used&&<span style={{fontSize:12,color:P.gold,fontWeight:700}}>✓ used</span>}
    </div>
    <span style={{fontSize:14,color:used?P.muted:t.text,lineHeight:1.6}}>{card.text}</span>
  </div>);
}

function SwappableCard({card,onSwap,swapLabel="Swap this stone"}){
  const t=CARD_TYPES[card.type];const shape=stoneShape(card.id);
  return(<div style={{background:t.bg,border:`1.5px solid ${t.border}`,borderRadius:shape.borderRadius,transform:shape.transform,boxShadow:shape.boxShadow,padding:"14px 18px",display:"flex",flexDirection:"column",gap:8}}>
    <div style={{display:"flex",alignItems:"center",gap:7}}><div style={{width:6,height:6,borderRadius:"50%",background:t.chip,flexShrink:0}}/><span style={{fontSize:9,fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:t.chip}}>{t.label}</span></div>
    <span style={{fontSize:14,color:t.text,lineHeight:1.6}}>{card.text}</span>
    <button onClick={()=>onSwap(card)} style={{alignSelf:"flex-start",marginTop:2,background:t.border,color:t.text,border:"none",borderRadius:6,padding:"6px 12px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{swapLabel}</button>
  </div>);
}

function ResourceTypePicker({onPick,prompt}){
  return(<div style={{display:"flex",flexDirection:"column",gap:10}}>
    {prompt&&<p style={{margin:"0 0 4px",fontSize:13,color:P.muted,textAlign:"center"}}>{prompt}</p>}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
      {Object.entries(CARD_TYPES).map(([type,t])=>(<button key={type} onClick={()=>onPick(type)} style={{background:t.bg,border:`1.5px solid ${t.border}`,borderRadius:"14px 10px 12px 10px",padding:"18px 12px",fontSize:13,fontWeight:700,color:t.chip,cursor:"pointer",textAlign:"center",fontFamily:"inherit",boxShadow:"2px 3px 6px rgba(0,0,0,0.4)"}}>{t.label}</button>))}
    </div>
  </div>);
}

function ScenarioCategoryPicker({onPick}){
  const entries=Object.entries(SCENARIO_CATEGORIES);
  const primary=entries.slice(0,4);const supplemental=entries.slice(4);
  const CatBtn=([key,cat])=>(<button key={key} onClick={()=>onPick(key)} style={{background:cat.bg,border:`1px solid ${cat.border}`,borderRadius:"12px 8px 10px 8px",padding:"14px 18px",display:"flex",alignItems:"center",gap:12,cursor:"pointer",fontFamily:"inherit",textAlign:"left",boxShadow:"2px 2px 6px rgba(0,0,0,0.4)",width:"100%"}}><span style={{fontSize:20}}>{cat.emoji}</span><span style={{fontSize:13,fontWeight:600,color:cat.chip}}>{cat.label}</span></button>);
  return(<div style={{display:"flex",flexDirection:"column",gap:8}}>
    <p style={{margin:"0 0 6px",fontSize:13,color:P.muted,textAlign:"center"}}>Choose a category for this round's scenario:</p>
    {primary.map(CatBtn)}
    <div style={{borderTop:`1px solid ${P.border}`,margin:"4px 0"}}/>
    {supplemental.map(CatBtn)}
  </div>);
}

function Timer({duration:init=60}){
  const DURATIONS=[30,60,90];
  const [duration,setDuration]=useState(init);const [timeLeft,setTimeLeft]=useState(init);const [running,setRunning]=useState(false);const [picking,setPicking]=useState(false);const ref=useRef(null);
  useEffect(()=>{if(running&&timeLeft>0){ref.current=setInterval(()=>setTimeLeft(t=>{if(t<=1){clearInterval(ref.current);setRunning(false);return 0;}return t-1;}),1000);}return()=>clearInterval(ref.current);},[running]);
  const toggle=()=>setRunning(r=>!r);const reset=()=>{clearInterval(ref.current);setRunning(false);setTimeLeft(duration);};const changeDuration=(d)=>{clearInterval(ref.current);setRunning(false);setDuration(d);setTimeLeft(d);setPicking(false);};
  const pct=timeLeft/duration;const urgent=timeLeft<=10&&timeLeft>0;const done=timeLeft===0;const C=2*Math.PI*26;
  return(<div style={{display:"flex",alignItems:"center",gap:16}}>
    <div style={{position:"relative",width:62,height:62,flexShrink:0}}>
      <svg width="62" height="62" style={{transform:"rotate(-90deg)"}}><circle cx="31" cy="31" r="26" fill="none" stroke={P.raised} strokeWidth="4"/><circle cx="31" cy="31" r="26" fill="none" stroke={done?P.border:urgent?"#c04030":P.gold} strokeWidth="4" strokeDasharray={C} strokeDashoffset={C*(1-pct)} strokeLinecap="round" style={{transition:"stroke-dashoffset 1s linear, stroke 0.3s"}}/></svg>
      <div onClick={()=>{if(!running)setPicking(p=>!p);}} style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:700,color:done?P.muted:urgent?"#e04030":P.gold,cursor:running?"default":"pointer"}}>{done?"✓":timeLeft}</div>
      {picking&&<div style={{position:"absolute",top:"110%",left:"50%",transform:"translateX(-50%)",background:P.surface,border:`1px solid ${P.border}`,borderRadius:8,padding:"6px 4px",display:"flex",flexDirection:"column",gap:2,zIndex:20,minWidth:64,boxShadow:"0 4px 12px rgba(0,0,0,0.5)"}}>{DURATIONS.map(d=><button key={d} onClick={()=>changeDuration(d)} style={{background:d===duration?P.raised:"transparent",color:d===duration?P.gold:P.muted,border:"none",borderRadius:6,padding:"6px 10px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit",textAlign:"center"}}>{d}s</button>)}</div>}
    </div>
    <div style={{display:"flex",gap:8}}><Btn onClick={toggle} variant="primary">{running?"Pause":timeLeft===duration?"Start":"Resume"}</Btn><Btn onClick={reset} variant="ghost">Reset</Btn></div>
    {done&&<span style={{fontSize:13,color:"#e04030",fontWeight:600}}>Time's up!</span>}
  </div>);
}

function StoneIcon({size=48,color=P.gold}){
  return(<svg width={size*3.2} height={size} viewBox="0 0 160 50" fill="none"><path d="M8 38 C4 36 2 30 4 22 C6 14 14 8 24 8 C34 8 40 14 38 24 C36 34 28 42 18 42 C13 42 10 40 8 38Z" fill={color} opacity="0.9"/><path d="M52 40 C46 38 42 30 44 20 C46 10 56 4 68 5 C80 6 86 14 84 26 C82 36 72 44 60 44 C56 44 54 42 52 40Z" fill={color}/><path d="M100 36 C96 32 96 24 100 16 C104 8 114 4 124 6 C134 8 140 16 138 26 C136 36 126 44 116 42 C108 40 102 40 100 36Z" fill={color} opacity="0.85"/></svg>);
}

// ── Homepage ──────────────────────────────────────────────────────────────────
function HomePage({onPlay,onHowToPlay}){
  return(<div style={{minHeight:"100dvh",background:P.bg,fontFamily:"system-ui,-apple-system,sans-serif",color:P.text,overflowX:"hidden"}}>
    <div style={{maxWidth:960,margin:"0 auto"}}>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"60px 24px 40px",textAlign:"center"}}>
        <StoneIcon size={48} color={P.gold}/>
        <h1 style={{fontFamily:"Georgia, 'Times New Roman', serif",fontSize:"clamp(48px, 10vw, 88px)",fontWeight:900,color:P.gold,margin:"20px 0 0",letterSpacing:"-0.02em",lineHeight:1}}>Cobblestones</h1>
        <p style={{fontSize:"clamp(15px, 3vw, 18px)",color:P.muted,marginTop:18,maxWidth:420,lineHeight:1.7,fontStyle:"italic"}}>A game of wandering and wondering.</p>
        <div style={{display:"flex",gap:12,marginTop:36,flexWrap:"wrap",justifyContent:"center"}}>
          <Btn onClick={onPlay} variant="primary" large>◆ &nbsp;Play</Btn>
          <Btn onClick={onHowToPlay} variant="outline" large>How to Play</Btn>
        </div>
      </div>
    </div>
  </div>);
}

// ── Mode Select ───────────────────────────────────────────────────────────────
function ModeSelectPage({onSelect,onHome}){
  return(<div style={{minHeight:"100dvh",background:P.bg,fontFamily:"system-ui,-apple-system,sans-serif",color:P.text}}>
    <div style={{maxWidth:960,margin:"0 auto",display:"flex",flexDirection:"column",minHeight:"100dvh"}}>
      <div style={{padding:"14px 24px 12px",background:P.surface,borderBottom:`1px solid ${P.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <button onClick={onHome} style={{background:"none",border:"none",color:P.muted,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>← Home</button>
        <div style={{display:"flex",alignItems:"center",gap:9}}><span style={{fontSize:12,color:P.gold,letterSpacing:"0.15em"}}>◆◆◆</span><span style={{fontSize:16,fontWeight:800,color:P.gold,letterSpacing:"0.05em"}}>Cobblestones</span></div>
        <div style={{width:60}}/>
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"32px 24px",gap:32}}>
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:22,fontWeight:800,color:P.gold,marginBottom:8}}>Choose your mode</div>
          <div style={{fontSize:14,color:P.muted,lineHeight:1.7,maxWidth:340,margin:"0 auto"}}>Both modes start the same way. The difference is the direction you travel.</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14,width:"100%",maxWidth:400}}>
          <button onClick={()=>onSelect("laying")} style={{background:P.surface,border:`1.5px solid ${P.border}`,borderRadius:"16px 10px 14px 10px",padding:"22px 24px",textAlign:"left",cursor:"pointer",fontFamily:"inherit",boxShadow:"2px 3px 8px rgba(0,0,0,0.4)"}}>
            <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:P.gold,marginBottom:6}}>Laying</div>
            <div style={{fontSize:15,fontWeight:700,color:P.text,marginBottom:6}}>Build your road</div>
            <div style={{fontSize:13,color:P.muted,lineHeight:1.6}}>Start with 1 stone. Win rounds to add more. First to carry 5 and win wins.</div>
            <div style={{display:"flex",gap:5,marginTop:14}}>
              {[1,2,3,4,5].map(i=><div key={i} style={{width:20,height:20,borderRadius:5,background:i===1?P.gold:P.raised,border:`1px solid ${i===1?P.goldLt:P.border}`,fontSize:9,display:"flex",alignItems:"center",justifyContent:"center",color:i===1?"#1a1208":P.faint,fontWeight:800}}>{i===5?"★":i}</div>)}
            </div>
          </button>
          <button onClick={()=>onSelect("clearing")} style={{background:P.surface,border:`1.5px solid ${P.border}`,borderRadius:"10px 16px 10px 14px",padding:"22px 24px",textAlign:"left",cursor:"pointer",fontFamily:"inherit",boxShadow:"2px 3px 8px rgba(0,0,0,0.4)"}}>
            <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:P.gold,marginBottom:6}}>Clearing</div>
            <div style={{fontSize:15,fontWeight:700,color:P.text,marginBottom:6}}>Clear your road</div>
            <div style={{fontSize:13,color:P.muted,lineHeight:1.6}}>Start with 5 stones. Win rounds to shed them. First to clear all 5 wins.</div>
            <div style={{display:"flex",gap:5,marginTop:14}}>
              {[1,2,3,4,5].map(i=><div key={i} style={{width:20,height:20,borderRadius:5,background:i===5?P.raised:P.gold,border:`1px solid ${i===5?P.border:P.goldLt}`,fontSize:9,display:"flex",alignItems:"center",justifyContent:"center",color:i===5?P.faint:"#1a1208",fontWeight:800}}>{6-i}</div>)}
            </div>
          </button>
        </div>
      </div>
    </div>
  </div>);
}

// ── How to Play ───────────────────────────────────────────────────────────────
function HowToPlayPage({onBack,onPlay}){
  const [activeMode,setActiveMode]=useState("laying");
  const isLaying=activeMode==="laying";

  const sharedSteps=[
    {
      step:"01",title:"Pick your first stone",
      body:isLaying
        ?"Choose a resource type — Object, Character, Concept, or Skill. You're dealt one card. That's your first stone. You'll need to work it into your story."
        :"Everyone starts with one of each type (4 stones) plus one more you choose — giving you 5 to start. You'll need to work all of them into your stories.",
      preview:<ResourceTypePicker onPick={()=>{}} prompt=""/>,
    },
    {
      step:"02",title:"One player is the Scenario Keeper",
      body:"Each round, someone takes on the Scenario Keeper role. They tap the Scenario Keeper button, choose a category, and the app deals a scenario — a situation, role, or dilemma everyone must respond to in their story.",
      preview:(<div style={{background:P.surface,border:`1px solid ${P.gold}`,borderRadius:"16px 10px 14px 10px",boxShadow:"3px 3px 10px rgba(0,0,0,0.5)",padding:"18px 16px"}}><div style={{fontSize:10,fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:P.muted,marginBottom:10}}>🏛️ History & Civilization</div><div style={{fontSize:14,lineHeight:1.7,color:P.text}}>You wrote the wrong thing into an important treaty. Explain to the assembled diplomats what happens next.</div></div>),
    },
    {
      step:"03",title:"Tell your story",
      body:"Each storyteller has 60 seconds (adjustable). Your job: tell a story that responds to the scenario and uses every stone in your hand. Tap a stone to mark it used as you go.",
      preview:(<div style={{display:"flex",flexDirection:"column",gap:10,pointerEvents:"none"}}><ResourceCard card={{type:"object",id:"htp-1",text:"A compass that always points toward lunch"}} usedIds={new Set(["htp-1"])}/><ResourceCard card={{type:"skill",id:"htp-2",text:"Can negotiate with furniture"}} usedIds={new Set()}/></div>),
    },
    {
      step:"04",title:isLaying?"Win or swap":"Win or swap",
      body:isLaying
        ?"After all stories are told, the Scenario Keeper picks a winner. Win and your hand refreshes with one extra stone — next round is harder. Lose and you swap one stone for a new one, keeping the same count."
        :"After all stories are told, the Scenario Keeper picks a winner. Win and you choose a stone type to remove — your hand refreshes one stone lighter. Lose and you swap one stone for a new one, same count.",
      preview:(<div style={{display:"flex",flexDirection:"column",gap:10}}>
        <div style={{background:P.raised,border:`1px solid ${P.gold}`,borderRadius:10,padding:"14px 16px"}}>
          <div style={{fontSize:12,fontWeight:700,color:P.gold,marginBottom:4}}>★ You won</div>
          <div style={{fontSize:13,color:P.muted,lineHeight:1.6}}>{isLaying?"Choose a new stone type. Your hand refreshes, now carrying one more.":"Choose a stone type to remove. Your hand refreshes, now carrying one fewer."}</div>
        </div>
        <div style={{background:P.surface,border:`1px solid ${P.border}`,borderRadius:10,padding:"14px 16px"}}>
          <div style={{fontSize:12,fontWeight:700,color:P.muted,marginBottom:4}}>◆ You lost</div>
          <div style={{fontSize:13,color:P.muted,lineHeight:1.6}}>Swap one stone for a new one. Same hand size.</div>
        </div>
      </div>),
    },
    {
      step:"05",title:isLaying?"The path is complete":"The road is clear",
      body:isLaying
        ?"The first player to win with five stones in hand is declared Champion. The road is theirs."
        :"The first player to shed all five stones wins. The road is cleared.",
      preview:(<div style={{display:"flex",justifyContent:"flex-start",padding:"16px 0 8px"}}>
        <div style={{display:"flex",gap:8}}>
          {[1,2,3,4,5].map(i=>{
            const active=isLaying?true:false;
            return <div key={i} style={{width:36,height:36,borderRadius:8,background:active?P.gold:P.raised,border:`1px solid ${active?P.goldLt:P.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:i===5?16:14,color:active?"#1a1208":P.faint,fontWeight:800,boxShadow:active?"0 1px 6px rgba(201,169,110,0.35)":"none"}}>{i===5?"★":i}</div>;
          })}
        </div>
      </div>),
    },
  ];

  return(<div style={{minHeight:"100dvh",background:P.bg,fontFamily:"system-ui,-apple-system,sans-serif",color:P.text}}>
    <div style={{maxWidth:960,margin:"0 auto"}}>
      <div style={{padding:"14px 24px 12px",background:P.surface,borderBottom:`1px solid ${P.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:10}}>
        <button onClick={onBack} style={{background:"none",border:"none",color:P.muted,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>← Back</button>
        <span style={{fontSize:15,fontWeight:800,color:P.gold,letterSpacing:"0.05em"}}>How to Play</span>
        <div style={{width:60}}/>
      </div>
      <div style={{maxWidth:720,margin:"0 auto",padding:"32px 24px 64px",display:"flex",flexDirection:"column",gap:40}}>
        <div style={{textAlign:"center",padding:"8px 0"}}>
          <StoneIcon size={36} color={P.gold}/>
          <h1 style={{fontFamily:"Georgia, serif",fontSize:32,fontWeight:900,color:P.gold,margin:"14px 0 10px"}}>How to Play</h1>
          <p style={{fontSize:14,color:P.muted,lineHeight:1.7,maxWidth:380,margin:"0 auto"}}>Cobblestones is a storytelling game for 3–8 players. Each round takes about 5–10 minutes. No materials needed beyond your device.</p>
        </div>

        {/* Mode toggle */}
        <div style={{display:"flex",background:P.surface,borderRadius:10,padding:4,border:`1px solid ${P.border}`,gap:4}}>
          {["laying","clearing"].map(m=>(
            <button key={m} onClick={()=>setActiveMode(m)} style={{flex:1,padding:"10px 16px",borderRadius:8,border:"none",background:activeMode===m?P.raised:"transparent",color:activeMode===m?P.gold:P.muted,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit",letterSpacing:"0.04em",transition:"all 0.2s"}}>
              {m==="laying"?"◆ Laying":"◇ Clearing"}
            </button>
          ))}
        </div>

        {/* Mode summary pill */}
        <div style={{background:P.surface,border:`1px solid ${P.border}`,borderRadius:10,padding:"14px 18px"}}>
          <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",color:P.gold,marginBottom:6}}>{isLaying?"Laying — build your road":"Clearing — clear your road"}</div>
          <div style={{fontSize:13,color:P.muted,lineHeight:1.65}}>{isLaying?"Start with 1 stone, win rounds to add more. First to carry 5 and win a round is Champion.":"Start with 5 stones (one of each type, plus one you choose). Win rounds to shed them one by one. First to reach 0 wins."}</div>
        </div>

        {sharedSteps.map((rule,i)=>(
          <div key={`${activeMode}-${i}`} style={{display:"flex",flexDirection:"column",gap:20}}>
            <div style={{display:"flex",alignItems:"flex-start",gap:16}}>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.2em",color:P.faint,paddingTop:4,flexShrink:0}}>{rule.step}</div>
              <div>
                <h2 style={{fontFamily:"Georgia, serif",fontSize:22,fontWeight:700,color:P.gold,margin:"0 0 8px"}}>{rule.title}</h2>
                <p style={{fontSize:14,color:P.muted,lineHeight:1.75,margin:0}}>{rule.body}</p>
              </div>
            </div>
            <div style={{marginLeft:32,pointerEvents:"none"}}>{rule.preview}</div>
            {i<sharedSteps.length-1&&<div style={{height:1,background:P.faint,marginTop:4}}/>}
          </div>
        ))}

        <div style={{background:P.surface,border:`1px solid ${P.border}`,borderRadius:12,padding:"20px 20px"}}>
          <div style={{fontSize:10,fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:P.muted,marginBottom:14}}>A few good rules of thumb</div>
          {["The Scenario Keeper rotates each round — everyone takes a turn judging.","You don't have to use every stone literally. A clever interpretation counts.","Shorter stories are usually better. Sixty seconds is more than enough.","The Scenario Keeper decides the winner. There's no voting. That's intentional.","If a scenario doesn't fit, the Keeper can deal a new one before the round starts."].map((tip,i)=>(
            <div key={i} style={{display:"flex",gap:10,marginBottom:i<4?10:0}}><span style={{color:P.gold,flexShrink:0,fontSize:13}}>◆</span><span style={{fontSize:13,color:P.muted,lineHeight:1.6}}>{tip}</span></div>
          ))}
        </div>

        <div style={{display:"flex",justifyContent:"center",paddingTop:8}}>
          <Btn onClick={onPlay} variant="primary" large>Start your road &nbsp;◆</Btn>
        </div>
      </div>
    </div>
  </div>);
}

// ── Game header ───────────────────────────────────────────────────────────────
function GameHeader({hand,phase,mode,onHome}){
  return(<div style={{padding:"14px 24px 12px",background:P.surface,borderBottom:`1px solid ${P.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:10}}>
    <button onClick={onHome} style={{background:"none",border:"none",color:P.muted,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>← Home</button>
    <div style={{display:"flex",alignItems:"center",gap:9}}>
      <span style={{fontSize:12,color:P.gold,letterSpacing:"0.15em"}}>◆◆◆</span>
      <span style={{fontSize:16,fontWeight:800,color:P.gold,letterSpacing:"0.05em"}}>Cobblestones</span>
    </div>
    {hand.length>0&&phase!=="CHAMPION"?<ScoreStones count={hand.length} mode={mode}/>:<div style={{width:60}}/>}
  </div>);
}

// ── Game ──────────────────────────────────────────────────────────────────────
const PHASE={PICK_EXTRA:"PICK_EXTRA",PICK_FIRST:"PICK_FIRST",PLAYING:"PLAYING",SCENARIO_CAT:"SCENARIO_CAT",SCENARIO:"SCENARIO",WIN_PICK:"WIN_PICK",LOSE_SWAP:"LOSE_SWAP",LOSE_REPLACE:"LOSE_REPLACE",CHAMPION:"CHAMPION"};

function GamePage({onHome,mode}){
  const isLaying=mode==="laying";
  const [phase,setPhase]=useState(isLaying?PHASE.PICK_FIRST:PHASE.PICK_FIRST);
  // For clearing: we track the base 4 cards first, then ask for extra
  const [baseHand,setBaseHand]=useState(null); // used during clearing setup
  const [hand,setHand]=useState([]);
  const [usedIds,setUsedIds]=useState(new Set());
  const [scenarioCard,setScenarioCard]=useState(null);
  const [scenarioCat,setScenarioCat]=useState(null);
  const [swapping,setSwapping]=useState(null);

  const toggleUsed=(id)=>setUsedIds(prev=>{const n=new Set(prev);n.has(id)?n.delete(id):n.add(id);return n;});

  // ── Laying setup: pick 1 card ──
  const pickFirstLaying=(type)=>{setHand([drawCard(type)]);setUsedIds(new Set());setPhase(PHASE.PLAYING);};

  // ── Clearing setup: auto-deal one of each, then pick extra ──
  const pickFirstClearing=(type)=>{
    // deal one of each type (4 cards total already drawn), plus chosen type
    const base=ALL_TYPES.map(t=>drawCard(t));
    const extra=drawCard(type);
    const full=shuffle([...base,extra]);
    setHand(full);setUsedIds(new Set());setPhase(PHASE.PLAYING);
  };

  // ── Win ──
  const wonRound=()=>{
    if(isLaying){
      if(hand.length>=5)setPhase(PHASE.CHAMPION);
      else setPhase(PHASE.WIN_PICK);
    } else {
      if(hand.length<=1)setPhase(PHASE.CHAMPION);
      else setPhase(PHASE.WIN_PICK);
    }
  };

  // Laying win: add a card
  const addWinCard=(newType)=>{
    const pt=hand.map(c=>c.type);hand.forEach(returnCard);
    const fresh=pt.map(t=>drawCard(t));fresh.push(drawCard(newType));
    setHand(shuffle(fresh));setUsedIds(new Set());setPhase(PHASE.PLAYING);
  };

  // Clearing win: player picks exactly 1 card to shed, hand refreshes one stone lighter
  const shedWinCard=(card)=>{
    returnCard(card);
    const remaining=hand.filter(c=>c.id!==card.id);
    remaining.forEach(returnCard);
    const fresh=remaining.map(c=>drawCard(c.type));
    setHand(shuffle(fresh));setUsedIds(new Set());setPhase(PHASE.PLAYING);
  };

  // ── Lose ──
  const lostRound=()=>setPhase(PHASE.LOSE_SWAP);
  const selectSwap=(card)=>{setSwapping(card);setPhase(PHASE.LOSE_REPLACE);};
  const pickReplacement=(type)=>{returnCard(swapping);setHand(h=>h.map(c=>c.id===swapping.id?drawCard(type):c));setUsedIds(new Set());setSwapping(null);setPhase(PHASE.PLAYING);};

  // ── Scenario ──
  const enterScenario=()=>setPhase(PHASE.SCENARIO_CAT);
  const pickCat=(cat)=>{setScenarioCat(cat);setScenarioCard(drawScenario(cat));setPhase(PHASE.SCENARIO);};
  const recast=()=>setScenarioCard(drawScenario(scenarioCat));
  const exitScenario=()=>{setScenarioCard(null);setScenarioCat(null);setPhase(PHASE.PLAYING);};
  const resetGame=()=>{hand.forEach(returnCard);setHand([]);setUsedIds(new Set());setScenarioCard(null);setScenarioCat(null);setSwapping(null);setPhase(PHASE.PICK_FIRST);};
  const catInfo=scenarioCat?SCENARIO_CATEGORIES[scenarioCat]:null;

  const winCount=isLaying?5:0;
  const championText=isLaying?"First to 5 Wins!":"The road is clear!";
  const championSub=isLaying?"Please announce that you've reached your destination. Collect your trophy and start a new game to continue.":"The road is cleared. The path is yours. Start a new game to continue.";

  return(<div style={{minHeight:"100dvh",background:P.bg,fontFamily:"system-ui,-apple-system,sans-serif",color:P.text}}>
    <div style={{maxWidth:960,margin:"0 auto",display:"flex",flexDirection:"column",minHeight:"100dvh"}}>
      <GameHeader hand={hand} phase={phase} mode={mode} onHome={onHome}/>
      <div style={{flex:1,overflowY:"auto"}}>
        <div style={{maxWidth:480,margin:"0 auto",padding:"20px 20px 44px",display:"flex",flexDirection:"column",gap:24}}>

          {phase===PHASE.PICK_FIRST&&(
            <>
              <div style={{textAlign:"center",padding:"16px 0 8px"}}>
                <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:P.gold,marginBottom:10}}>{isLaying?"Laying":"Clearing"}</div>
                <div style={{fontSize:22,fontWeight:800,color:P.gold,marginBottom:10}}>{isLaying?"Pick your first stone.":"Pick your extra stone."}</div>
                <div style={{fontSize:14,color:P.muted,lineHeight:1.7,maxWidth:300,margin:"0 auto"}}>{isLaying?"Choose a resource type. You'll need to work it into your story.":"You'll receive one of each type plus this one. You must eventually use all of them."}</div>
              </div>
              <ResourceTypePicker onPick={isLaying?pickFirstLaying:pickFirstClearing}/>
            </>
          )}

          {phase===PHASE.PLAYING&&(<>
            <div>
              <Label>Your Stones</Label>
              <div style={{display:"flex",flexDirection:"column",gap:12}}>{hand.map(c=><ResourceCard key={c.id} card={c} usedIds={usedIds} onToggleUsed={toggleUsed}/>)}</div>
              {hand.length>=1&&<div style={{fontSize:11,color:P.faint,marginTop:8,textAlign:"center"}}>Tap a stone to mark it used in your story</div>}
            </div>
            <div><Label>Timer</Label><div style={{background:P.surface,borderRadius:10,padding:16,border:`1px solid ${P.border}`}}><Timer duration={60}/></div></div>
            <div>
              <Label>After your story</Label>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                <Btn onClick={wonRound} variant="primary" fullWidth>★ &nbsp;I won this round</Btn>
                <Btn onClick={lostRound} variant="secondary" fullWidth>◆ &nbsp;I lost this round</Btn>
              </div>
            </div>
            <div><Label>Scenario Keeper</Label><Btn onClick={enterScenario} variant="ghost" fullWidth>⬡ &nbsp;I'm dealing the scenario this round</Btn></div>
          </>)}

          {phase===PHASE.SCENARIO_CAT&&(<>
            <div style={{textAlign:"center",padding:"12px 0 4px"}}>
              <div style={{fontSize:20,fontWeight:800,color:P.gold,marginBottom:6}}>Scenario Keeper</div>
              <div style={{fontSize:14,color:P.muted,lineHeight:1.65}}>Your stones are saved. Choose a category for this round.</div>
            </div>
            <ScenarioCategoryPicker onPick={pickCat}/>
          </>)}

          {phase===PHASE.SCENARIO&&catInfo&&(<>
            <div style={{background:"#261604",border:`1px solid #6a4810`,borderRadius:8,padding:"10px 14px"}}>
              <div style={{fontSize:11,fontWeight:700,color:"#c9a050",letterSpacing:"0.06em"}}>{catInfo.emoji} {catInfo.label} · your stones are saved</div>
            </div>
            <div><Label>The Scenario</Label>
              <div style={{background:P.surface,border:`1px solid ${P.gold}`,borderRadius:"16px 10px 14px 10px",boxShadow:"3px 3px 10px rgba(0,0,0,0.5)",padding:"20px 18px"}}>
                <div style={{fontSize:15,lineHeight:1.75,color:P.text}}>{scenarioCard}</div>
              </div>
            </div>
            <div><Label>Timer</Label><div style={{background:P.surface,borderRadius:10,padding:16,border:`1px solid ${P.border}`}}><Timer duration={60}/></div></div>
            <div><Label>Round controls</Label>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                <Btn onClick={recast} variant="secondary" fullWidth>↩ &nbsp;Deal a different scenario</Btn>
                <Btn onClick={exitScenario} variant="primary" fullWidth>✓ &nbsp;Done — return to my stones</Btn>
              </div>
            </div>
          </>)}

          {phase===PHASE.WIN_PICK&&(<>
            <div style={{textAlign:"center",padding:"16px 0 8px"}}>
              <div style={{fontSize:36,color:P.gold}}>★</div>
              <div style={{fontSize:22,fontWeight:800,color:P.gold,marginTop:6}}>You won!</div>
              <div style={{fontSize:14,color:P.muted,marginTop:10,lineHeight:1.7}}>
                {isLaying
                  ?`Your stones are refreshed. Pick a type for your new one — next round you'll carry ${hand.length+1}.`
                  :`Choose one stone to clear. Your hand refreshes with ${hand.length-1}.`}
              </div>
            </div>
            <div style={{height:1,background:P.border,margin:"4px 0 8px"}}/>
            {isLaying
              ?<ResourceTypePicker onPick={addWinCard} prompt="What kind of stone do you want to add?"/>
              :<div style={{display:"flex",flexDirection:"column",gap:12}}>
                {hand.map(c=><SwappableCard key={c.id} card={c} onSwap={shedWinCard} swapLabel="Clear this stone"/>)}
               </div>
            }
          </>)}

          {phase===PHASE.LOSE_SWAP&&(<>
            <div style={{textAlign:"center",padding:"12px 0 4px"}}>
              <div style={{fontSize:36,color:P.gold}}>◆</div>
              <div style={{fontSize:22,fontWeight:800,color:P.gold,marginTop:4}}>Swap a stone.</div>
              <div style={{fontSize:14,color:P.muted,marginTop:8,lineHeight:1.65}}>Choose one to replace. Your hand size stays the same.</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>{hand.map(c=><SwappableCard key={c.id} card={c} onSwap={selectSwap}/>)}</div>
          </>)}

          {phase===PHASE.LOSE_REPLACE&&(<>
            <div style={{textAlign:"center",padding:"12px 0 4px"}}>
              <div style={{fontSize:20,fontWeight:800,color:P.gold}}>Choose a replacement.</div>
              <div style={{fontSize:14,color:P.muted,marginTop:6}}>What type of stone fills the gap?</div>
            </div>
            <ResourceTypePicker onPick={pickReplacement}/>
          </>)}

          {phase===PHASE.CHAMPION&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:20,textAlign:"center",padding:"32px 0"}}>
              <div style={{fontSize:56}}>★</div>
              <div style={{fontSize:28,fontWeight:800,color:P.gold,letterSpacing:"0.04em",fontFamily:"Georgia, serif"}}>{championText}</div>
              <ScoreStones count={isLaying?5:0} mode={mode}/>
              <div style={{fontSize:15,color:P.muted,lineHeight:1.7,maxWidth:300,textAlign:"center"}}>{championSub}</div>
              <div style={{display:"flex",gap:10}}>
                <Btn onClick={resetGame} variant="primary">Play again</Btn>
                <Btn onClick={onHome} variant="secondary">Home</Btn>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  </div>);
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App(){
  const [screen,setScreen]=useState("home");
  const [mode,setMode]=useState(null);

  const handleModeSelect=(m)=>{setMode(m);setScreen("game");};
  const goHome=()=>{setScreen("home");setMode(null);};

  return(<>
    {screen==="home"      &&<HomePage onPlay={()=>setScreen("mode")} onHowToPlay={()=>setScreen("howtoplay")}/>}
    {screen==="mode"      &&<ModeSelectPage onSelect={handleModeSelect} onHome={goHome}/>}
    {screen==="game"      &&<GamePage onHome={goHome} mode={mode}/>}
    {screen==="howtoplay" &&<HowToPlayPage onBack={()=>setScreen("home")} onPlay={()=>setScreen("mode")}/>}
  </>);
}
