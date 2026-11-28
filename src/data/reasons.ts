import { Reason, ReasonCategory } from "@/types";

export const REASON_CATEGORIES: Array<{
  id: ReasonCategory;
  label: string;
  range: string;
  description: string;
}> = [
  {
    id: "hogwarts",
    label: "Our Hogwarts Universe",
    range: "01 – 10",
    description: "Wizarding references, shared magic, and the spells only the two of us know.",
  },
  {
    id: "booktok",
    label: "The BookTok Chapter",
    range: "11 – 20",
    description: "Your love for stories, late-night reading, and the chapters we're writing slowly.",
  },
  {
    id: "seven-stars",
    label: "The Seven Stars",
    range: "21 – 30",
    description: "BTS, all seven stars, dancing, and the comfort you find in music and stories.",
  },
  {
    id: "distance",
    label: "Thane to Koparkhairane",
    range: "31 – 40",
    description: "Wishing the map between us was a little shorter—and making the miles feel worth it.",
  },
  {
    id: "college",
    label: "College Shenanigans",
    range: "41 – 50",
    description: "The lift, the canteen, the strict NO PDA IN CLG rule, and all our secret smiles.",
  },
  {
    id: "google-meet",
    label: "Google Meet Universe",
    range: "51 – 60",
    description: "All-day video calls, quiet company, and turning ordinary screens into home.",
  },
  {
    id: "hot-professor",
    label: "The Hot Professor",
    range: "61 – 70",
    description: "Messy hair, nerdy tangents, and my favourite nickname you ever gave me.",
  },
  {
    id: "unfinished-movies",
    label: "Our Unfinished Movies",
    range: "71 – 78",
    description: "500 Days of Summer, How to Lose a Guy in 10 Days, and empty-theatre distractions.",
  },
  {
    id: "future",
    label: "The Future We Dream About",
    range: "79 – 90",
    description: "Studying abroad, bookshelves, messy hair, dancing, and ordinary days together.",
  },
  {
    id: "what-matters",
    label: "Things That Matter Most",
    range: "91 – 100",
    description: "Going slow, respecting each other's worlds, and everything that makes us, us.",
  },
];

export const REASONS_INTRO_LETTER = {
  title: "One Hundred Little Reasons",
  subtitle: "Because if I tried to explain everything I adore about you, even a hundred wouldn't be enough.",
  centralQuote:
    "I don't need 100 different ways to ask you to be mine. I want 100 different ways to tell you why I'm so glad you're you.",
  paragraphs: [
    "Kanak,",
    "I once thought that expressing how much someone means to you required finding the perfect words.",
    "But then I realised that sometimes it's the smallest things that make someone extraordinary.",
    "The way you think. The way you laugh. The way you turn a random Google Meet call, an unfinished movie, or a quiet second in the college canteen into my favourite part of the day.",
    "So I decided to collect a hundred little pieces of us.",
    "Not to rush you, and never to ask for more than you're ready to give—just so you have something to open whenever you want a reminder of how much I genuinely enjoy knowing you, one chapter at a time.",
  ],
  signature: "With all my love,\nZaid",
};

export const EXTRA_HEART_NOTE = {
  title: "A Little Something I Couldn't Fit Into 100 Notes",
  subtitle: "An unnumbered letter kept beside the archive",
  paragraphs: [
    "My dearest Kanak,",
    "Since 9 November, you've quietly become the person I want to tell everything to—from the nerdiest thing I learned today to the smallest thought I didn't know I was carrying.",
    "I know we come from different worlds, and I know we both want to take things slowly. I respect that more than I can put into a short note. Good things don't need to be rushed to be real.",
    "Whether we're stuck between Thane and Koparkhairane, laughing over Ansh's commentary, or finally planning to finish one of our two unfinished movies, I'm just really grateful I get to walk through this chapter with you.",
    "Happy birthday, Kanak. Never stop being exactly who you are.",
  ],
  signature: "Always in your corner,\nZaid",
};

const styles: Array<Reason["variantStyle"]> = ["parchment", "ivory", "wax-sealed", "annotated"];
const pickStyle = (id: number): Reason["variantStyle"] => styles[(id - 1) % styles.length];

export const initialReasons: Reason[] = [
  // ═══════════════════════════════════════════════════════════════════
  // 1. OUR HOGWARTS UNIVERSE (01 – 10)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 1,
    title: "Your Own Hogwarts Letter",
    category: "hogwarts",
    message:
      "If owls actually delivered letters to Thane, would you let me be the one waiting outside with you just to see your face when yours finally arrived?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "wax-sealed",
    handwrittenNote: "The very first note in the archive.",
  },
  {
    id: 2,
    title: "A Muggle-Born Miracle",
    category: "hogwarts",
    message:
      "How did someone who lives in the ordinary world manage to make everyday life feel more magical than half the spells in Hogwarts?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(2),
  },
  {
    id: 3,
    title: "Late-Night Common Room Talks",
    category: "hogwarts",
    message:
      "If we were ever sorted into different houses, would you still sneak down to meet me by the staircase after curfew—just to talk about everything and nothing?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(3),
  },
  {
    id: 4,
    title: "The Marauder's Map Problem",
    category: "hogwarts",
    message:
      "Be honest: if we had the Marauder's Map in college, wouldn't we mostly just use it to check when the corridor is empty enough to break your NO PDA rule?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(4),
  },
  {
    id: 5,
    title: "Expecto Patronum",
    category: "hogwarts",
    message:
      "Do you realise that half the memories I'd use to cast a Patronus are literally just you laughing over something ridiculous on call?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(5),
  },
  {
    id: 6,
    title: "Hogsmeade Coffee Dates",
    category: "hogwarts",
    message:
      "Can we pretend our next casual hangout is a Hogsmeade weekend, except instead of Butterbeer I just get an excuse to sit right next to you?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(6),
  },
  {
    id: 7,
    title: "The Mirror of Erised",
    category: "hogwarts",
    message:
      "If you stood in front of the Mirror of Erised right now, do you think it would show you surrounded by books, studying abroad, and maybe someone with messy hair annoying you in the background?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(7),
  },
  {
    id: 8,
    title: "Felix Felicis",
    category: "hogwarts",
    message:
      "I didn't need Liquid Luck on 9 November—somehow I just got lucky enough that you decided to keep talking to me.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(8),
  },
  {
    id: 9,
    title: "The Pensieve",
    category: "hogwarts",
    message:
      "If I could bottle a few memories in a Pensieve—our stolen cinema kisses, your sleepy voice on call, the lift—which one would you want to replay first?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(9),
  },
  {
    id: 10,
    title: "Always, Not Rushed",
    category: "hogwarts",
    message:
      "Even in a wizarding world full of time-turners, would you let me enjoy this exact chapter with you at the exact pace you want?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(10),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 2. THE BOOKTOK CHAPTER (11 – 20)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 11,
    title: "Not Rushing to the Last Page",
    category: "booktok",
    message:
      "Would you let me keep discovering every chapter of you, without ever rushing to the last page?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "annotated",
    handwrittenNote: "Slow burns are better anyway.",
  },
  {
    id: 12,
    title: "Your BookTok Standards",
    category: "booktok",
    message:
      "Considering how impossibly high your fictional men standards are on BookTok, should I take it as a compliment that you still put up with a real-life nerd?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(12),
  },
  {
    id: 13,
    title: "Annotated Margins",
    category: "booktok",
    message:
      "If our relationship was one of your favourite romance novels, what kind of little note would you underline and leave in the margin?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(13),
  },
  {
    id: 14,
    title: "When You're Lost in a Book",
    category: "booktok",
    message:
      "Can I be the person who sits quietly beside you while you read, only interrupting occasionally when you hit a chapter that makes you blush?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(14),
  },
  {
    id: 15,
    title: "Your Secret Book Recommendations",
    category: "booktok",
    message:
      "Would you ever trust me enough to tell me what's actually in that one spicy BookTok folder you read at 1 a.m.?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(15),
  },
  {
    id: 16,
    title: "A Slow-Burn Tropes Fan",
    category: "booktok",
    message:
      "Since we both know slow-burn romances hit ten times harder than rushed ones, aren't you glad we're taking our time?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(16),
  },
  {
    id: 17,
    title: "Bookstore Dates",
    category: "booktok",
    message:
      "Can I take you to a bookstore someday with zero time limit, just to watch your eyes light up while you pick out three books you definitely don't have shelf space for?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(17),
  },
  {
    id: 18,
    title: "My Favourite Storyteller",
    category: "booktok",
    message:
      "Do you know how cute you get when you're passionately explaining a book plot to me and accidentally spoil half of it because you're too excited?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(18),
  },
  {
    id: 19,
    title: "Better Than Fiction",
    category: "booktok",
    message:
      "Fictional boyfriends have dramatic monologues, sure—but do any of them let you ramble on Google Meet for six hours straight and still ask for more?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(19),
  },
  {
    id: 20,
    title: "Our Own Epilogue (Much Later)",
    category: "booktok",
    message:
      "No spoilers yet—but don't you think the story we're writing at our own pace is already worth rereading?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(20),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 3. THE SEVEN STARS (21 – 30)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 21,
    title: "All Seven Stars",
    category: "seven-stars",
    message:
      "I love how you never pick favourites lightly—you genuinely love all seven of them for who they are, and that same loyal heart shows in how you care about people in real life too.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "wax-sealed",
  },
  {
    id: 22,
    title: "Purple Lights & Quiet Comfort",
    category: "seven-stars",
    message:
      "Whenever life gets noisy, can I be one of the places—right beside your BTS playlists—where you feel completely at ease?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(22),
  },
  {
    id: 23,
    title: "Watch Me Try to Dance",
    category: "seven-stars",
    message:
      "Since you actually know how to dance and I have the coordination of a confused giraffe, would you still let me embarrass myself dancing with you?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(23),
  },
  {
    id: 24,
    title: "Your BTS Concert Energy",
    category: "seven-stars",
    message:
      "Someday, when you're screaming your heart out at a concert in a sea of purple lights, can I be the one standing right behind you holding your bag and smiling like an idiot?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(24),
  },
  {
    id: 25,
    title: "K-Drama Standards vs. Real Life",
    category: "seven-stars",
    message:
      "I might not own a dramatic slow-motion umbrella in Seoul, but can I still be the guy who checks if you got home to Thane safely every single night?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(25),
  },
  {
    id: 26,
    title: "Your C-Drama & K-Drama Binges",
    category: "seven-stars",
    message:
      "Would you let me sit through an entire 40-episode drama with you—even if I pause every ten minutes to ask who's related to whom?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(26),
  },
  {
    id: 27,
    title: "Our Shared Playlist",
    category: "seven-stars",
    message:
      "Can we keep adding songs to our own little soundtrack—the ones that remind you of seven stars and the ones that remind me of you?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(27),
  },
  {
    id: 28,
    title: "When You Dance When Nobody's Looking",
    category: "seven-stars",
    message:
      "You have this natural rhythm and joy when you dance—do you realise how happy it makes me just watching you be completely in your element?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(28),
  },
  {
    id: 29,
    title: "Borahae",
    category: "seven-stars",
    message:
      "You already know what purple means to you—so can I quietly remind you that you're appreciated through every single colour of the day, not just the easy ones?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(29),
  },
  {
    id: 30,
    title: "A Small Universe of Stars",
    category: "seven-stars",
    message:
      "Seven stars in the sky, and somehow you still manage to shine brighter than all of them combined—at least to me.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(30),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 4. THE THANE–KOPARKHAIRANE DISTANCE (31 – 40)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 31,
    title: "Thane to Koparkhairane",
    category: "distance",
    message:
      "Would you let me be the person who makes the annoying distance between Thane and Koparkhairane feel a little less frustrating?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "ivory",
  },
  {
    id: 32,
    title: "Calculating Travel Time",
    category: "distance",
    message:
      "Don't you ever wish we lived five minutes apart so 'I miss you' could turn into 'open the door' instead of checking train timings?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(32),
  },
  {
    id: 33,
    title: "Worth Every Kilometre",
    category: "distance",
    message:
      "Even when the commute feels endless, do you know there isn't a single day where seeing you for an hour doesn't feel worth the entire trip?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(33),
  },
  {
    id: 34,
    title: "Text Me When You Reach Home",
    category: "distance",
    message:
      "Can I keep being the slightly over-protective idiot who can't relax properly until you message me that you're safely back in Thane?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(34),
  },
  {
    id: 35,
    title: "Goodbyes at the Gate",
    category: "distance",
    message:
      "Why do the last five minutes before we head back to Thane and Koparkhairane always feel like they pass in ten seconds?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(35),
  },
  {
    id: 36,
    title: "Halfway Between Us",
    category: "distance",
    message:
      "If we could teleport half the distance between our two cities away right now, what's the first completely ordinary thing you'd want to do together?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(36),
  },
  {
    id: 37,
    title: "Random Visits Someday",
    category: "distance",
    message:
      "Can we look forward to the day when dropping by with your favourite snack doesn't require planning an expedition across Navi Mumbai and Thane?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(37),
  },
  {
    id: 38,
    title: "Different Postcodes, Same Orbit",
    category: "distance",
    message:
      "Even when we're miles apart on opposite sides of the map, somehow talking to you still makes you feel like the closest person in my world.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(38),
  },
  {
    id: 39,
    title: "Counting Down to the Next Meet",
    category: "distance",
    message:
      "Is it weird that I already start looking forward to the next time we'll see each other before I've even made it back to Koparkhairane?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(39),
  },
  {
    id: 40,
    title: "No More Maps Between Us",
    category: "distance",
    message:
      "One day, when we don't have to measure our time together in travel hours, do you think we'll actually miss complaining about the commute—even a little?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(40),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 5. OUR COLLEGE SHENANIGANS (41 – 50)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 41,
    title: "The 'NO PDA IN CLG' Rule",
    category: "college",
    message:
      "Can I be your favourite person to mildly bend the 'NO PDA IN CLG' rule with—strictly within your comfort zone, of course?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "annotated",
    handwrittenNote: "Strictly under the radar.",
  },
  {
    id: 42,
    title: "The College Lift",
    category: "college",
    message:
      "Be honest—is half the thrill of those college lift moments the closeness, or watching you panic every time the floor indicator gets close to stopping?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(42),
  },
  {
    id: 43,
    title: "Canteen Hand-Holding",
    category: "college",
    message:
      "Even when you insist on zero PDA, do you realise how ridiculously happy it makes me just sneaking a second to hold your hand under the canteen table?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(43),
  },
  {
    id: 44,
    title: "That Look Across the Room",
    category: "college",
    message:
      "How do you manage to keep a completely straight face in front of Ani, Aishu, and Satvik two seconds after we just shared a secret moment?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(44),
  },
  {
    id: 45,
    title: "The Lift Door Reflex",
    category: "college",
    message:
      "Nobody steps back faster than you when you hear footsteps outside a lift—and honestly, it's one of the cutest, funniest things I've ever seen.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(45),
  },
  {
    id: 46,
    title: "Canteen Excuses",
    category: "college",
    message:
      "Do you think anyone else notices how I somehow always end up sitting next to you in the canteen, or are we actually decent at pretending to be subtle?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(46),
  },
  {
    id: 47,
    title: "Stealing Five Minutes Between Lectures",
    category: "college",
    message:
      "Why does five minutes with you between boring lectures recharge me more than eight hours of actual sleep?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(47),
  },
  {
    id: 48,
    title: "Our Little Secret",
    category: "college",
    message:
      "Don't you love having a whole little world of inside jokes and stolen glances right in the middle of a crowded college campus?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(48),
  },
  {
    id: 49,
    title: "Trying Not to Smile",
    category: "college",
    message:
      "When you try to look stern and remind me 'no PDA' while clearly fighting back a smile, do you know you lose all intimidation immediately?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(49),
  },
  {
    id: 50,
    title: "Making Ordinary Campus Days Worth It",
    category: "college",
    message:
      "Even on the most exhausting college days, knowing I'll bump into you in the corridor or sit by you in the canteen makes showing up effortless.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(50),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 6. THE GOOGLE MEET UNIVERSE (51 – 60)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 51,
    title: "All-Day Google Meet Calls",
    category: "google-meet",
    message:
      "How is it possible that we can stay on a Google Meet call for practically the entire day and I still don't feel ready to hang up?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "wax-sealed",
  },
  {
    id: 52,
    title: "Comfortable Silence on Call",
    category: "google-meet",
    message:
      "You're the only person I can sit on a video call with while neither of us says a word for twenty minutes—and it still feels like the best company in the world.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(52),
  },
  {
    id: 53,
    title: "Screen-Share Movie Nights",
    category: "google-meet",
    message:
      "Why does watching a movie over a slightly laggy Google Meet screen-share with you beat going to an IMAX theatre with anyone else?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(53),
  },
  {
    id: 54,
    title: "When You Get Sleepy on Call",
    category: "google-meet",
    message:
      "Do you realise how adorable your sleepy, half-mumbled voice gets at the end of a long call when you refuse to admit you're tired?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(54),
  },
  {
    id: 55,
    title: "Your Face on My Screen",
    category: "google-meet",
    message:
      "Half the time when we're watching something on Google Meet, do you catch me looking at your little camera window instead of the actual movie?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(55),
  },
  {
    id: 56,
    title: "Random Call Interruptions",
    category: "google-meet",
    message:
      "Even when Ansh wanders in or your Wi-Fi acts up mid-sentence, somehow those chaotic interruptions just make our calls feel more like home.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(56),
  },
  {
    id: 57,
    title: "11:59 PM Calls",
    category: "google-meet",
    message:
      "Remember when we say 'okay, just five more minutes' on Google Meet and suddenly it's two hours later? Can we never fix our sense of time?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(57),
  },
  {
    id: 58,
    title: "Everyday Mundane Updates",
    category: "google-meet",
    message:
      "Tell me honestly: isn't it kind of magic that telling each other the tiniest, most boring parts of our day on Meet somehow makes everything feel lighter?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(58),
  },
  {
    id: 59,
    title: "Meeting Link Sent",
    category: "google-meet",
    message:
      "Still one of my favourite notifications on any given day: seeing that you're free and ready to hop on Meet.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(59),
  },
  {
    id: 60,
    title: "The Day We Won't Need Google Meet",
    category: "google-meet",
    message:
      "I love our endless calls—but wouldn't it be nice when we can just walk into the next room instead of sending a meeting link?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(60),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 7. THE HOT PROFESSOR COLLECTION (61 – 70)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 61,
    title: "Your Permanent Hot Professor",
    category: "hot-professor",
    message:
      "Can I have the privilege of being your permanent Hot Professor, even when my lectures are absolutely useless?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "parchment",
    handwrittenNote: "Office hours: 24/7.",
  },
  {
    id: 62,
    title: "My Messy Hair",
    category: "hot-professor",
    message:
      "Since you somehow love my messy hair more than when I actually try to comb it, am I officially allowed to never buy hair gel again?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(62),
  },
  {
    id: 63,
    title: "Unrequested Nerd Tangents",
    category: "hot-professor",
    message:
      "How do you manage to look at me with actual fondness when I'm mid-rant about some ridiculously nerdy topic nobody asked about?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(63),
  },
  {
    id: 64,
    title: "Extra Credit Policy",
    category: "hot-professor",
    message:
      "Just so you know, if the Hot Professor ever gives out extra credit, you've already earned 100/100 just for calling me that.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(64),
  },
  {
    id: 65,
    title: "The Nerdy Boyfriend Effect",
    category: "hot-professor",
    message:
      "Most people tease nerds, and then there's you—making me feel weirdly attractive just for explaining how things work.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(65),
  },
  {
    id: 66,
    title: "Fixing My Hair",
    category: "hot-professor",
    message:
      "Whenever you run your fingers through my hair or tell me not to flatten it, do you realise my brain completely stops functioning for three seconds?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(66),
  },
  {
    id: 67,
    title: "Ansh Approves Too",
    category: "hot-professor",
    message:
      "I don't want to brag, but winning over Ansh too might be one of my proudest achievements—do I get bonus points for little brother approval?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(67),
  },
  {
    id: 68,
    title: "Late-Night Doubt Clearing",
    category: "hot-professor",
    message:
      "Anytime you want a completely unqualified Hot Professor to help you study—or mostly distract you—will you let me apply for the job?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(68),
  },
  {
    id: 69,
    title: "The Way You Say 'Hot Professor'",
    category: "hot-professor",
    message:
      "Nobody else on earth could say that nickname with the exact mix of teasing and affection that you do.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(69),
  },
  {
    id: 70,
    title: "Built Entirely for You",
    category: "hot-professor",
    message:
      "Let's be real: only a giant nerd who fell hopelessly for you would code an entire digital universe for your birthday. Happy with your Hot Professor?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(70),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 8. OUR UNFINISHED MOVIES (71 – 78)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 71,
    title: "500 Days of Summer",
    category: "unfinished-movies",
    message:
      "Would you let me be the person who finally finishes 500 Days of Summer with you, even if it takes us another twenty Google Meet calls?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "ivory",
    handwrittenNote: "Still stuck halfway through.",
  },
  {
    id: 72,
    title: "How to Lose a Guy in 10 Days",
    category: "unfinished-movies",
    message:
      "Ironic that we still haven't finished How to Lose a Guy in 10 Days—mostly because talking to you is always way better than the movie, right?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(72),
  },
  {
    id: 73,
    title: "Both Unfinished Chapters",
    category: "unfinished-movies",
    message:
      "Would you let us finish both our unfinished movies someday, preferably without getting distracted by each other?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(73),
  },
  {
    id: 74,
    title: "Empty Theatre Kisses",
    category: "unfinished-movies",
    message:
      "Can we go to an almost-empty movie theatre again soon—even if we both know we're going to miss at least twenty minutes of the actual plot?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(74),
  },
  {
    id: 75,
    title: "The Back Row",
    category: "unfinished-movies",
    message:
      "Why do empty cinema halls feel like the quietest, safest little hideouts in the city whenever I'm sitting beside you?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(75),
  },
  {
    id: 76,
    title: "Our Terrible Movie Completion Rate",
    category: "unfinished-movies",
    message:
      "If we can't even finish two rom-coms without pausing to talk and laugh, imagine how long a whole trilogy would take us.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(76),
  },
  {
    id: 77,
    title: "Movie Spoilers Don't Matter",
    category: "unfinished-movies",
    message:
      "Honestly, I don't even care how 500 Days of Summer ends for them—I just love that it's become our own little unfinished inside joke.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(77),
  },
  {
    id: 78,
    title: "Double Feature Someday",
    category: "unfinished-movies",
    message:
      "When we finally watch the endings of both movies together in person, can I keep the ticket stubs as proof we actually finished something?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(78),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 9. THE FUTURE WE DREAM ABOUT (79 – 90)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 79,
    title: "Space in a Future Home",
    category: "future",
    message:
      "Can we save a little space in our future home for your books, my messy hair, and an unreasonable number of movie nights?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "wax-sealed",
  },
  {
    id: 80,
    title: "Studying Abroad Together",
    category: "future",
    message:
      "When we eventually pack our bags for further studies abroad, doesn't the thought of figuring out a whole new country together make the future feel exciting?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(80),
  },
  {
    id: 81,
    title: "Grocery Runs in Another Country",
    category: "future",
    message:
      "I know studying abroad sounds big and dramatic, but half of what I look forward to is just doing boring weekend grocery runs with you and arguing over snacks.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(81),
  },
  {
    id: 82,
    title: "A Bookshelf Just for You",
    category: "future",
    message:
      "Wherever we end up living someday, can I promise you at least one ridiculously tall bookshelf dedicated completely to your BookTok haul?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(82),
  },
  {
    id: 83,
    title: "Kitchen Dancing",
    category: "future",
    message:
      "Can you picture us years from now—you dancing around the kitchen to BTS while I terribly burn dinner and pretend I meant to do that?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(83),
  },
  {
    id: 84,
    title: "Two Desks, One Room",
    category: "future",
    message:
      "Just imagining both of us studying late at night in the same apartment—you reading, me coding, sharing a mug of tea—makes me smile every time.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(84),
  },
  {
    id: 85,
    title: "December Birthdays Together",
    category: "future",
    message:
      "Since you're 9 December and I'm 29 December, how great is it that every year we get a whole twenty-day December season just to celebrate each other?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(85),
    handwrittenNote: "9 Dec & 29 Dec.",
  },
  {
    id: 86,
    title: "Zero More Goodbyes at Night",
    category: "future",
    message:
      "One day, instead of saying goodnight and hanging up a call, wouldn't it feel nice to just turn off the lamp and still be in the same place?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(86),
  },
  {
    id: 87,
    title: "Cheering for Your Ambitions",
    category: "future",
    message:
      "Before anything else, I want to see you chase every degree, career goal, and dream you have—and I'll be right there cheering the loudest.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(87),
  },
  {
    id: 88,
    title: "Rainy Evenings Abroad",
    category: "future",
    message:
      "Would you spend a rainy Sunday in some cold city abroad wrapped in a blanket with me, finally rewatching Harry Potter from the very first movie?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(88),
  },
  {
    id: 89,
    title: "Keeping Our Friends Close",
    category: "future",
    message:
      "No matter where life takes us, I hope Ani, Aishu, Satvik, and Ansh always remain part of the stories we laugh about years from now.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(89),
  },
  {
    id: 90,
    title: "An Ordinary Beautiful Life",
    category: "future",
    message:
      "Nothing flashy or fake—just a quiet, warm, slightly chaotic ordinary life where we still make each other laugh like we do right now.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(90),
  },

  // ═══════════════════════════════════════════════════════════════════
  // 10. THE THINGS THAT MATTER MOST (91 – 100)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 91,
    title: "Taking Things Slowly",
    category: "what-matters",
    message:
      "When you remind me that we should go slow, I don't hear hesitation—I hear someone who cares enough to build something real and steady. And I'm completely happy walking at your pace.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "annotated",
    handwrittenNote: "No rush. Ever.",
  },
  {
    id: 92,
    title: "9 November",
    category: "what-matters",
    message:
      "If I could go back to 9 November and tell myself how much that one conversation was going to mean to me, I wouldn't change a single word.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(92),
  },
  {
    id: 93,
    title: "Two Different Worlds, One Care",
    category: "what-matters",
    message:
      "I know the differences in our backgrounds—mine as a Muslim, yours as a Hindu Brahmin—can make us anxious when we think too far ahead. I don't have magic answers, only a promise to always treat your family, your faith, and your heart with complete respect.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "parchment",
  },
  {
    id: 94,
    title: "Understanding Without Pressuring",
    category: "what-matters",
    message:
      "You never have to figure out the entire future in one night. Can we just keep understanding each other honestly, one step at a time?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(94),
  },
  {
    id: 95,
    title: "Never Losing Yourself",
    category: "what-matters",
    message:
      "I never want being with me to mean changing who you are, what you believe, or what matters to you. I love you because you're you.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(95),
  },
  {
    id: 96,
    title: "Choosing You in the Small Moments",
    category: "what-matters",
    message:
      "Big gestures are nice, but isn't it the small daily things—listening, checking in, showing up on hard days—that actually show someone you care?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(96),
  },
  {
    id: 97,
    title: "On the Days Anxiety Hits",
    category: "what-matters",
    message:
      "Whenever worries about tomorrow feel loud, can we sit down and talk through them gently together instead of carrying them alone?",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(97),
  },
  {
    id: 98,
    title: "A Safe Place to Land",
    category: "what-matters",
    message:
      "More than anything else, I just want to be a place in your life where you feel heard, respected, and never pressured.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: pickStyle(98),
  },
  {
    id: 99,
    title: "9 December 2007",
    category: "what-matters",
    message:
      "Thank you for being born on 9 December—and for somehow wandering into my life nineteen Novembers later.",
    discovered: false,
    isFinale: false,
    isPersonalised: true,
    variantStyle: "annotated",
    handwrittenNote: "One last note waiting ahead.",
  },
  {
    id: 100,
    title: "The Reason Behind All the Reasons",
    category: "what-matters",
    message:
      "And if you ever wonder why I made all of this, here's the simplest answer I can give you.\n\nBecause you're you.\n\nFrom Thane to Koparkhairane, from college lifts to six-hour Google Meet calls, from unfinished movies to all the chapters we haven't even reached yet—getting to know you slowly has become one of my favourite things about being alive.\n\nThese hundred notes are not a limit, and they're not asking you to rush anything.\n\nThey're just a hundred little ways of saying how glad I am that you exist.\n\nHappy birthday, Kanak.",
    discovered: false,
    isFinale: true,
    isPersonalised: true,
    variantStyle: "wax-sealed",
    handwrittenNote: "Happy Birthday, Kanak. — Zaid",
  },
];

const VALID_CATEGORIES = new Set<ReasonCategory>([
  "hogwarts",
  "booktok",
  "seven-stars",
  "distance",
  "college",
  "google-meet",
  "hot-professor",
  "unfinished-movies",
  "future",
  "what-matters",
]);

export function validateReasons(reasons: Reason[]): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (reasons.length !== 100) {
    errors.push(`Expected 100 reasons, found ${reasons.length}`);
  }

  const seenIds = new Set<number>();
  let finaleCount = 0;

  for (const r of reasons) {
    if (r.id < 1 || r.id > 100) errors.push(`Invalid ID out of range: ${r.id}`);
    if (seenIds.has(r.id)) errors.push(`Duplicate ID: ${r.id}`);
    seenIds.add(r.id);
    if (!r.title || !r.title.trim()) errors.push(`Reason #${r.id} missing title`);
    if (!r.message || !r.message.trim()) errors.push(`Reason #${r.id} missing message`);
    if (!VALID_CATEGORIES.has(r.category)) errors.push(`Reason #${r.id} invalid category: ${r.category}`);
    if (r.isFinale) finaleCount++;
  }

  if (finaleCount !== 1) {
    errors.push(`Expected exactly 1 finale reason, found ${finaleCount}`);
  }
  const reason100 = reasons.find((r) => r.id === 100);
  if (!reason100?.isFinale) {
    errors.push("Reason #100 must have isFinale: true");
  }

  return { valid: errors.length === 0, errors };
}

if (process.env.NODE_ENV !== "production") {
  const check = validateReasons(initialReasons);
  if (!check.valid) {
    console.error("100 Little Reasons validation failed:", check.errors);
  }
}
